#!/usr/bin/env python3
"""Deixa os modelos .glb leves: reduz as texturas para no máximo 1024 px e regrava em WebP.

Uso:  python3 tools/otimizar-glb.py            (otimiza todos os .glb de public/assets)
      python3 tools/otimizar-glb.py --restaurar (volta os originais guardados em assets-originais/)

- O original de cada arquivo é guardado em assets-originais/ antes da primeira alteração.
- Texturas repetidas dentro do mesmo arquivo viram uma só.
- Também gera public/assets/base-leve.glb: a arena sem texturas, usada pelo estilo cartum
  (que pinta o piso de cor lisa e descartava 5 MB de textura depois de baixar).
Precisa do Pillow (pip install pillow).
"""
import hashlib, io, json, shutil, struct, sys, time
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ASSETS = RAIZ / 'public' / 'assets'
ORIGINAIS = RAIZ / 'assets-originais'
LADO_MAX = 1024
CHAVES_TEXTURA = ('baseColorTexture', 'metallicRoughnessTexture', 'normalTexture', 'occlusionTexture', 'emissiveTexture')


def barra(feito, total, inicio, texto):
    pct = int(100 * feito / max(1, total))
    cheio = pct // 5
    gasto = time.time() - inicio
    falta = (gasto / feito * (total - feito)) if feito else 0
    print(f"[{'#' * cheio}{'.' * (20 - cheio)}] {pct:3d}%  {feito}/{total}  faltam ~{falta:4.0f}s  {texto}", flush=True)


def ler_glb(caminho):
    d = caminho.read_bytes()
    assert d[:4] == b'glTF', f'{caminho} não é um GLB'
    tam_json = struct.unpack_from('<I', d, 12)[0]
    gltf = json.loads(d[20:20 + tam_json])
    pos = 20 + tam_json
    binario = b''
    if pos < len(d):
        tam_bin = struct.unpack_from('<I', d, pos)[0]
        binario = d[pos + 8:pos + 8 + tam_bin]
    return gltf, binario


def gravar_glb(caminho, gltf, pedacos):
    """pedacos: bytes de cada bufferView, na ordem de gltf['bufferViews']."""
    corpo = bytearray()
    for bv, dados in zip(gltf['bufferViews'], pedacos):
        while len(corpo) % 4: corpo.append(0)
        bv['byteOffset'] = len(corpo); bv['byteLength'] = len(dados); bv['buffer'] = 0
        corpo += dados
    while len(corpo) % 4: corpo.append(0)
    gltf['buffers'] = [{'byteLength': len(corpo)}]
    j = json.dumps(gltf, separators=(',', ':')).encode('utf-8')
    j += b' ' * (-len(j) % 4)
    total = 12 + 8 + len(j) + 8 + len(corpo)
    caminho.write_bytes(b'glTF' + struct.pack('<II', 2, total) + struct.pack('<I', len(j)) + b'JSON' + j
                        + struct.pack('<I', len(corpo)) + b'BIN\x00' + bytes(corpo))


def pedacos_de(gltf, binario):
    return [binario[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']] for bv in gltf.get('bufferViews', [])]


def remover_views(gltf, pedacos, remover):
    """Tira bufferViews e corrige os índices de quem aponta para os que ficaram."""
    mapa, novos_bv, novos_p = {}, [], []
    for i, (bv, p) in enumerate(zip(gltf['bufferViews'], pedacos)):
        if i in remover: continue
        mapa[i] = len(novos_bv); novos_bv.append(bv); novos_p.append(p)
    for a in gltf.get('accessors', []):
        if 'bufferView' in a: a['bufferView'] = mapa[a['bufferView']]
        for k in ('indices', 'values'):
            if 'sparse' in a and 'bufferView' in a['sparse'].get(k, {}): a['sparse'][k]['bufferView'] = mapa[a['sparse'][k]['bufferView']]
    for im in gltf.get('images', []):
        if 'bufferView' in im: im['bufferView'] = mapa[im['bufferView']]
    gltf['bufferViews'] = novos_bv
    return novos_p


def refs_de_textura(gltf):
    """Devolve (dono, chave) de cada referência de textura nos materiais."""
    for m in gltf.get('materials', []):
        pbr = m.get('pbrMetallicRoughness', {})
        for dono in (m, pbr, *[e for e in m.get('extensions', {}).values() if isinstance(e, dict)]):
            for k in list(dono):
                if k.endswith('Texture') and isinstance(dono[k], dict) and 'index' in dono[k]:
                    yield dono, k


def otimizar_texturas(caminho):
    gltf, binario = ler_glb(caminho)
    if not gltf.get('images'): return 0
    pedacos = pedacos_de(gltf, binario)
    fonte = lambda t: t.get('extensions', {}).get('EXT_texture_webp', {}).get('source', t.get('source'))
    # imagens de cor (aceitam mais compressão) x dados (normal, rugosidade)
    de_cor = set()
    for dono, k in refs_de_textura(gltf):
        if k in ('baseColorTexture', 'emissiveTexture'): de_cor.add(fonte(gltf['textures'][dono[k]['index']]))
    vistos, troca, mudou = {}, {}, 0
    for i, im in enumerate(gltf['images']):
        if 'bufferView' not in im: continue
        dados = pedacos[im['bufferView']]
        img = Image.open(io.BytesIO(dados)); img.load()
        chave = hashlib.sha1(img.tobytes()).hexdigest() + str(img.size)
        if chave in vistos: troca[i] = vistos[chave]; mudou += 1; continue
        vistos[chave] = i
        if im.get('mimeType') == 'image/webp' and max(img.size) <= LADO_MAX: continue
        if max(img.size) > LADO_MAX: img.thumbnail((LADO_MAX, LADO_MAX), Image.LANCZOS)
        if img.mode not in ('RGB', 'RGBA'): img = img.convert('RGBA' if 'A' in img.getbands() or 'transparency' in img.info else 'RGB')
        if img.mode == 'RGBA' and img.getchannel('A').getextrema()[0] == 255: img = img.convert('RGB')  # alfa todo opaco: não precisa
        saida = io.BytesIO(); img.save(saida, 'WEBP', quality=80 if i in de_cor else 92, method=6)
        pedacos[im['bufferView']] = saida.getvalue(); im['mimeType'] = 'image/webp'; mudou += 1
    if not mudou: return 0
    # texturas passam a apontar para a imagem WebP (e para a primeira cópia, quando havia repetidas)
    for t in gltf.get('textures', []):
        s = troca.get(fonte(t), fonte(t))
        t.pop('source', None); t.setdefault('extensions', {})['EXT_texture_webp'] = {'source': s}
    if troca:  # tira as imagens repetidas
        mapa_im, novas, fora = {}, [], set()
        for i, im in enumerate(gltf['images']):
            if i in troca: fora.add(im['bufferView']); continue
            mapa_im[i] = len(novas); novas.append(im)
        gltf['images'] = novas
        for t in gltf['textures']: t['extensions']['EXT_texture_webp']['source'] = mapa_im[t['extensions']['EXT_texture_webp']['source']]
        pedacos = remover_views(gltf, pedacos, fora)
    for lista in ('extensionsUsed', 'extensionsRequired'):
        if 'EXT_texture_webp' not in gltf.setdefault(lista, []): gltf[lista].append('EXT_texture_webp')
    gravar_glb(caminho, gltf, pedacos)
    return mudou


def gerar_sem_textura(origem, destino):
    gltf, binario = ler_glb(origem)
    pedacos = pedacos_de(gltf, binario)
    fora = {im['bufferView'] for im in gltf.get('images', []) if 'bufferView' in im}
    for dono, k in list(refs_de_textura(gltf)): del dono[k]
    for k in ('images', 'textures', 'samplers'): gltf.pop(k, None)
    for lista in ('extensionsUsed', 'extensionsRequired'):
        if lista in gltf:
            gltf[lista] = [e for e in gltf[lista] if e != 'EXT_texture_webp']
            if not gltf[lista]: del gltf[lista]
    pedacos = remover_views(gltf, pedacos, fora)
    gravar_glb(destino, gltf, pedacos)


def main():
    arquivos = sorted(p for p in ASSETS.rglob('*.glb') if p.name != 'base-leve.glb')
    if '--restaurar' in sys.argv:
        inicio = time.time()
        for n, p in enumerate(arquivos, 1):
            orig = ORIGINAIS / p.relative_to(ASSETS)
            if orig.exists(): shutil.copy2(orig, p)
            barra(n, len(arquivos), inicio, f"{p.name}: {'restaurado' if orig.exists() else 'sem cópia guardada'}")
        return
    inicio, antes_total, depois_total = time.time(), 0, 0
    total = len(arquivos) + 1
    for n, p in enumerate(arquivos, 1):
        orig = ORIGINAIS / p.relative_to(ASSETS)
        if not orig.exists(): orig.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(p, orig)
        antes = p.stat().st_size
        mudou = otimizar_texturas(p)
        depois = p.stat().st_size
        antes_total += antes; depois_total += depois
        barra(n, total, inicio, f"{p.name}: {antes / 1e6:.2f} MB -> {depois / 1e6:.2f} MB ({mudou} textura(s) alterada(s))")
    leve = ASSETS / 'base-leve.glb'
    gerar_sem_textura(ASSETS / 'base.glb', leve)
    barra(total, total, inicio, f"base-leve.glb (arena sem textura): {leve.stat().st_size / 1e6:.2f} MB")
    print(f"Total: {antes_total / 1e6:.1f} MB -> {depois_total / 1e6:.1f} MB. Originais em {ORIGINAIS.relative_to(RAIZ)}/")


if __name__ == '__main__':
    main()
