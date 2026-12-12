// Textos que o público VÊ ou OUVE no Battle Ring, em inglês (en) e alemão (de).
// Script comum (não é módulo): carrega antes de tudo e deixa prontos window.IDIOMA, window.T e window.TEXTOS.
// Como escolher o idioma: ?lang=de ou ?lang=en no endereço. Sem isso, vale LINGUA do servidor
// (vem de /api/lingua.js, carregado antes deste arquivo). Sem nenhum dos dois: inglês.
// Regra: en e de têm sempre as MESMAS chaves (tools/testar-idiomas.js confere).
// Textos com dados (nome, número...) são funções. Os textos de avisos aceitam HTML (<strong>).
// Painel de debug, botões do operador e logs do console ficam fora daqui, em inglês.
(function (raiz) {
  const en = {
    idiomaNome: 'English',
    numero: 'en-US', // formato de número (1.5 em inglês, 1,5 em alemão)

    // ----- Vozes do navegador -----
    vozLang: 'en-US',
    vozPrefixo: /^en/i,
    vozRegiao: /en[-_]US/i,
    vozFem: /samantha|zira|susan|karen|moira|tessa|victoria|allison|ava|female/i,
    vozMasc: /daniel|alex|david|mark|fred|aaron|guy|tom|male|eddy/i,
    vozesMascPreferidas: ['Google UK English Male', 'Microsoft David', 'Microsoft Mark', 'Guy'],
    vozesFemPreferidas: ['Google UK English Female', 'Microsoft Zira'],

    // ----- Tela e HUD fixos (atributo data-t no HTML) -----
    subtitulo: 'Push everyone out of the arena!',
    carregando: 'Loading...',
    arenaCarregada: 'Arena loaded',
    rotuloJogadores: 'players',
    rotuloVivos: 'alive',
    avisoIA: 'This game contains AI-generated elements',
    placarTitulo: 'Wins / Points',
    guiaAutoTitulo: 'AUTO JOIN',
    guiaAutoDesc: 'joined the live = you play!',
    guiaComentarTitulo: 'COMMENT anything',
    guiaComentarDesc: 'Push your opponent!',
    guiaRitmoTitulo: 'LIKE or COMMENT "fast"',
    guiaRitmoDesc: 'Boosts your attack!',
    somAviso: '🔇 Tap the screen to turn the sound on',

    // ----- Indicador do narrador (canto de baixo da tela) -----
    narradorPronto: 'Narrator ready',
    narradorGerando: 'Generating line...',
    narradorFalando: 'Speaking...',
    narradorLimite: 'Limit reached',
    narradorErroServico: 'Service error',
    narradorErro: 'Error',
    narradorDesligadoLimite: 'Narrator off: test spending limit reached',

    // ----- Rodada: faixa central e etiqueta do topo -----
    rodadaAguardando: 'WAITING',
    bannerAguardando: 'WAITING',
    bannerAguardandoSub: 'Waiting for fighters...',
    rodada: (n) => `ROUND ${n}`,
    preparem: 'Get ready!',
    ja: 'GO!',
    luta: 'FIGHT!',
    venceu: (nome) => `${nome} WINS!`,
    venceuSub: (vitorias, pontos) => `${vitorias} ${vitorias === 1 ? 'win' : 'wins'} — ${pontos} ${pontos === 1 ? 'point' : 'points'}`,
    empate: 'DRAW!',
    empateSub: 'Nobody was left in the arena...',
    proximaRodada: 'NEXT ROUND',
    placarVitorias: (v) => `${v}W`,

    // ----- Avisos (lado esquerdo) -----
    entrouArena: (n) => `<strong>${n}</strong> joined the arena!`,
    entrouArenaSimples: (n) => `${n} joined the arena!`,
    empurrouFora: (quem, vitima) => `<strong>${quem}</strong> pushed <strong>${vitima}</strong> out!`,
    caiu: (n) => `<strong>${n}</strong> fell!`,
    golpes: (emoji, n, fator) => `${emoji} <strong>${n}</strong>: hits x${fator}`,
    entrouComo: (n, personagem) => `<strong>${n}</strong> joined${personagem ? ` as ${personagem}` : ''}! 🎮`,
    empurrou: (n, alvo) => `<strong>${n}</strong> pushed ${alvo}!`,
    meteoroAviso: (n) => `☄️ <strong>${n}</strong> called a METEOR!`,
    tornadoAviso: (n) => `🌪️ <strong>${n}</strong> called a TORNADO!`,
    atacou: (n, alvo) => `⚡ <strong>${n}</strong> attacked <strong>${alvo}</strong>!`,
    slamAviso: (n) => `⚡ <strong>${n}</strong> did a GROUND SLAM!`,
    forcaExtra: (n) => `❤️ <strong>${n}</strong> got EXTRA POWER!`,
    seguiuEntrou: (n) => `<strong>${n}</strong> followed and joined! 👊`,
    seguiu: (n) => `⭐ <strong>${n}</strong> followed! +30% POWER!`,
    compartilhou: (n) => `🛡️ <strong>${n}</strong> shared! Speed + Shield!`,
    arenaAviso: (nome) => `Arena: ${nome}`,
    conectadoLive: (sala) => `Live connected! Room: ${sala}`,
    conexao: (erro) => `Connection: ${erro}`,
    erro: (erro) => `Error: ${erro}`,
    espectadoresEncontrados: (n) => `${n} viewers found!`,
    conectadoA: (u) => `Connected to @${u}!`,
    conectandoAuto: (u) => `Connecting automatically to @${u}!`,
    apagandoJogadores: 'Deleting old players...',

    // Nome dos efeitos dos presentes (faixa grande e fala do anunciante)
    efeitos: { vip: 'METEOR SPIN', big: 'SHOCKWAVE SLAM', medium: 'GROUND SLAM', small: 'POWER UP' },
    // Palavras de quadrinho que pulam nos socos (estilo cartum)
    palavrasCartum: ['POW!', 'BAM!', 'THUD!', 'SMACK!'],
    // Letreiro sobre o lutador que recebeu like
    golpesPlaca: (fator) => `HITS x${fator}`,
    // Modos da câmera automática (aviso "📷 ...")
    cameraModos: { dramatic: 'dramatic', orbit: 'orbit', follow: 'follow', cinematic: 'cinematic', low_orbit: 'low_orbit' },
    // Nomes das arenas: estilo cartum e estilo clássico (?estilo=classico)
    arenasCartum: { blue_sky: 'Day', sunset: 'Sunset', night: 'Night', forest: 'Forest', desert: 'Candy' },
    arenasClassico: { blue_sky: 'Blue Sky', sunset: 'Sunset', night: 'Night', forest: 'Forest', desert: 'Desert' },
    // Nomes falados/mostrados dos lutadores do elenco cartum (por id)
    personagens: { FAISCA: 'Spark', SOMBRA: 'Shadow', PARAFUSO: 'Bolt', APITO: 'Whistle', BOLOTA: 'Acorn', COMETA: 'Comet' },

    // Dados mandados ao narrador do servidor (entram no pedido ao LLM)
    alguem: 'Someone',
    eMais: (n) => ` and ${n} more`,

    // ----- Anunciante (voz do navegador) -----
    anuncioRodada: (r) => `Round ${r}! Get ready! Fight!`,
    anuncioVencedor1: 'And the winner is...',
    anuncioVencedor2: (n) => `${n}!`,
    anuncioVencedor3: (n) => `Congratulations, ${n}! Battle Ring champion!`,
    anuncioEmpate: 'A draw! Nobody survived! The fight ended even!',
    anuncioPresente: {
      vip: [
        (n, e) => `${n} activated ${e}! Everybody is flying!`,
        (n, e) => `${n} with ${e}! Unbelievable!`,
        (n, e) => `${n} used ${e}! What power!`,
      ],
      big: [
        (n, e) => `${n} activated ${e}! What strength!`,
        (n, e) => `${n} with ${e}! Impressive!`,
        (n, e) => `${n} used ${e}! Incredible!`,
      ],
      medium: [
        (n, e) => `${n} activated ${e}! Nice!`,
        (n, e) => `${n} with ${e}! Well done!`,
        (n, e) => `${n} used ${e}! Attack!`,
      ],
      small: [
        (n, e) => `${n} got ${e}!`,
        (n, e) => `${n} with ${e}!`,
        (n, e) => `${n} activated ${e}!`,
      ],
    },
    anuncioEliminacao: [
      (n) => `${n} was eliminated!`,
      (n) => `${n} left the ring!`,
      (n) => `${n} fell!`,
      (n) => `${n} fell and can't get up!`,
    ],
    anuncioEntrou: (n) => `${n} entered the ring!`,
    anuncioSeguiu: (n) => `${n} followed! The power went up!`,
    anuncioTeste: 'Ladies and gentlemen! Welcome to Battle Ring! Let the fight begin!',

    // ----- Conversa entre lutadores (balões + vozes do navegador) -----
    // d(categoria, fala do 1º, resposta do 2º, condição) · nr(categoria, fala do narrador)
    // c: { lowHp, bothLow, dominated, close } · ctx.streamMinutes: minutos de live
    dialogos: (n1, n2, ctx, c, d, nr) => [
      // === Saudação ===
      d('saudacao', `Hey, ${n2}! Ready to fight?`, `Ready, ${n1}! I won't lose!`),
      d('saudacao', `${n2}! Do you dare face me?`, `More than enough, ${n1}! Let's go!`),
      d('saudacao', `Wow, ${n2} looks strong today!`, `Thanks, ${n1}! You too!`),
      d('saudacao', `Welcome to the ring, ${n2}!`, `Ready for the brawl, ${n1}!`),
      d('saudacao', `${n2}! It's been a while!`, `True, ${n1}! I missed fighting!`),
      d('saudacao', `We finally meet again, ${n2}!`, `This time I win, ${n1}!`),
      d('saudacao', `${n2}! Your energy is different today!`, `I'm at a hundred percent, ${n1}!`),
      d('saudacao', `Hey, ${n2}! Did you warm up?`, `I did, ${n1}! The muscles are ready!`),
      d('saudacao', `${n2}! Great to fight you!`, `Same here, ${n1}! This will be fun!`),
      d('saudacao', `${n2}! Let's put on a show for the crowd!`, `Deal, ${n1}! Showtime!`),

      // === Desafio ===
      d('desafio', `${n2}! Come at me! Don't run!`, `I'm not running, ${n1}! Get ready to lose!`),
      d('desafio', `Who wants to fight me?`, `Me, ${n1}! Let's do it!`),
      d('desafio', `${n2}! Get ready!`, `I'm already ready, ${n1}!`),
      d('desafio', `${n2}! Are you sure you want to face me?`, `Absolutely sure, ${n1}!`),
      d('desafio', `I won't show mercy, ${n2}!`, `Neither will I, ${n1}!`),
      d('desafio', `${n2}! Look at my punch!`, `Mine is stronger, ${n1}!`),
      d('desafio', `${n2}! Don't cry, okay!`, `I never cry, ${n1}!`),
      d('desafio', `Today the victory is mine, ${n2}!`, `Keep dreaming, ${n1}! The day is mine!`),
      d('desafio', `${n2}! This ring is mine!`, `We'll see, ${n1}!`),
      d('desafio', `I won't back down, ${n2}!`, `You can try, ${n1}!`),

      // === Conversa leve ===
      d('conversa', `What a beautiful day, ${n2}!`, `Perfect for a brawl, ${n1}!`),
      d('conversa', `${n2}! What are you eating after this?`, `A well-seasoned victory, ${n1}!`),
      d('conversa', `Who will win today, I wonder?`, `Me, ${n1}! No doubt!`),
      d('conversa', `${n2}! Did you train?`, `I did, ${n1}! Let's prove it!`),
      d('conversa', `${n2}! Are you a morning or a night person?`, `Team fight, ${n1}!`),
      d('conversa', `I have a good feeling today!`, `A feeling of defeat, ${n1}? Ha ha!`),
      d('conversa', `${n2}! Do you believe in destiny?`, `I do! And mine is to win, ${n1}!`),
      d('conversa', `Today the stars are on my side!`, `The stars prefer the strongest, ${n1}!`),
      d('conversa', `${n2}! Ever had a strange dream?`, `I dreamed I beat you, ${n1}!`),
      d('conversa', `I love the smell of this ring!`, `That's the smell of victory, ${n1}!`),
      d('conversa', `${n2}! Who is your idol?`, `The champions, ${n1}! Like me!`),

      // === Motivação ===
      d('motivacao', `Let's go, ${n2}! With guts!`, `With guts, ${n1}! We can do it!`),
      d('motivacao', `${n2}! Don't give up!`, `Never, ${n1}!`),
      d('motivacao', `Who wants to be the champion?`, `Me, ${n1}! Definitely me!`),
      d('motivacao', `${n2}! Show your strength!`, `Watch this, ${n1}!`),
      d('motivacao', `Let's fight with honor!`, `Agreed, ${n1}! Fair play!`),
      d('motivacao', `${n2}! Give it your best!`, `Always, ${n1}! A hundred percent!`),
      d('motivacao', `The strong win!`, `Then I win, ${n1}!`),
      d('motivacao', `${n2}! No fear!`, `I was never afraid, ${n1}!`),

      // === Reação à luta (usa a situação do jogo) ===
      d('reacao', `Wow, ${n2} is dominating!`, `I really am strong, ${n1}!`, c.dominated),
      d('reacao', `${n2}! Your health is almost gone!`, `I can still beat you, ${n1}!`, c.lowHp),
      d('reacao', `What an even fight!`, `It's not over yet, ${n1}!`, c.close),
      d('reacao', `${n2}! You're so strong!`, `Heavy training, ${n1}!`),
      d('reacao', `That was close!`, `You got lucky, ${n1}! But it won't last!`),
      d('reacao', `${n2}! What a great defense!`, `Your attack is good too, ${n1}!`),
      d('reacao', `Who will fall first, I wonder?`, `It won't be me, ${n1}!`, c.bothLow),
      d('reacao', `${n2}! You're tough to take down!`, `So are you, ${n1}! It's balanced!`, c.close),
      d('reacao', `What a nice punch, ${n2}!`, `Thanks, ${n1}! There's more where that came from!`),
      d('reacao', `I almost fell!`, `Careful, ${n1}! I won't go easy!`),
      d('reacao', `${n2}! What stamina!`, `I can go all day, ${n1}!`),
      d('reacao', `This fight will become a legend!`, `Definitely, ${n1}!`),
      d('reacao', `What a fast counterattack!`, `Champion reflexes, ${n1}!`),
      d('reacao', `Who is stronger, after all?`, `It's obvious, ${n1}! It's me!`, c.close),

      // === Arena ===
      d('arena', `What a cool arena, ${n2}!`, `It's great for an epic fight, ${n1}!`),
      d('arena', `${n2}! Do you like this arena?`, `I do! But I like winning more, ${n1}!`),
      d('arena', `The mood here is different!`, `More exciting, ${n1}!`),
      d('arena', `${n2}! This arena brings luck!`, `Luck for whom, ${n1}? Ha ha!`),
      d('arena', `What beautiful light!`, `Perfect for the final fight, ${n1}!`),
      d('arena', `${n2}! This arena has a special energy!`, `I feel it too, ${n1}!`),

      // === Humor ===
      d('humor', `${n2}! What did you eat to get so strong?`, `I ate courage, ${n1}!`),
      d('humor', `I forgot to bring a snack!`, `Your defeat will be the snack, ${n1}! Ha ha!`),
      d('humor', `${n2}! Got any secret move?`, `I do! It's a secret, ${n1}!`),
      d('humor', `If I win, you pay for the snack!`, `If I win, you're the one paying, ${n1}!`),
      d('humor', `${n2}! Have you ever lost?`, `I have! But never to you, ${n1}!`),
      d('humor', `I just remembered I have an appointment later!`, `An appointment with defeat, ${n1}? Ha ha!`),
      d('humor', `${n2}! How are you so fast?`, `Secret, ${n1}! But I can be even faster!`),
      d('humor', `I almost fell asleep just now!`, `Rest well after losing, ${n1}!`),
      d('humor', `${n2}! What sneakers are those?`, `Champion sneakers, ${n1}!`),
      d('humor', `If we were a team, nobody could beat us!`, `But we're rivals, ${n1}! So I win!`),

      // === Plateia ===
      d('plateia', `So many people watching, ${n2}!`, `Let's put on a show, ${n1}!`),
      d('plateia', `${n2}! Say hi to the crowd!`, `Hi, everyone! Thanks for watching!`),
      d('plateia', `Who does the crowd want to win?`, `They'll pick me, ${n1}!`),
      d('plateia', `${n2}! Let's fight for them!`, `Definitely, ${n1}! Showtime!`),
      d('plateia', `Look, new people arrived!`, `Welcome! Enjoy the fight!`),
      d('plateia', `${n2}! Let's not let the crowd down!`, `Never! This is for you all!`),

      // === Tempo de live ===
      d('tempo', `We're already ${ctx.streamMinutes} minutes into the live!`, `Time flies when you're having fun, ${n1}!`, ctx.streamMinutes > 10),
      d('tempo', `${n2}! Can you still go on?`, `Forever, ${n1}!`, ctx.streamMinutes > 30),
      d('tempo', `What a long night!`, `Long and exciting, ${n1}!`),
      d('tempo', `${n2}! We're not done yet!`, `We haven't even started, ${n1}!`),
      d('tempo', `I'm getting tired!`, `Don't give up, ${n1}! We can do it!`, ctx.streamMinutes > 60),
      d('tempo', `${n2}! Is this a marathon?`, `It's a race to victory, ${n1}!`, ctx.streamMinutes > 45),

      // === Comida e cotidiano ===
      d('cotidiano', `${n2}! Are you hungry?`, `Hungry for victory, ${n1}!`),
      d('cotidiano', `Today I had rice and beans!`, `Champion food, ${n1}!`),
      d('cotidiano', `${n2}! What do you want to drink?`, `An ice-cold victory, ${n1}!`),
      d('cotidiano', `I feel like having a coffee!`, `Champion coffee, ${n1}!`),
      d('cotidiano', `${n2}! Do you like music?`, `I do! Fight music, ${n1}!`),
      d('cotidiano', `I heard a great song today!`, `That's our theme, ${n1}!`),
      d('cotidiano', `${n2}! Do you have a pet?`, `I do! His name is Grit, ${n1}!`),
      d('cotidiano', `I want to travel after this!`, `Travel like a champion, ${n1}!`),
      d('cotidiano', `${n2}! What's your favorite movie?`, `An action movie! Just like our fight, ${n1}!`),
      d('cotidiano', `I like the rain!`, `Rain brings luck, ${n1}!`),
      d('cotidiano', `${n2}! What time did you wake up?`, `Right on time for victory, ${n1}!`),
      d('cotidiano', `I saw a cute kitten today!`, `No cat is cuter than me, ${n1}!`),
      d('cotidiano', `${n2}! Do you prefer coffee or tea?`, `I prefer courage, ${n1}!`),
      d('cotidiano', `I just finished training!`, `The best training is fighting, ${n1}!`),

      // === Games ===
      d('games', `${n2}! This looks like a fighting game!`, `It's better than a game, ${n1}!`),
      d('games', `If this were a game, we'd already be at the boss fight!`, `I'm the boss, ${n1}!`),
      d('games', `${n2}! Which game do you play?`, `The game of life, ${n1}! And I'm winning!`),
      d('games', `We need a combo!`, `Each with our own, ${n1}!`),
      d('games', `${n2}! Are you player one or two?`, `Always player one, ${n1}!`),
      d('games', `This looks like the final boss!`, `And I'm going to win, ${n1}!`),
      d('games', `${n2}! Are you using a cheat code?`, `My code is training, ${n1}!`),
      d('games', `The game isn't over yet, ${n2}!`, `There's still a continue, ${n1}!`),

      // === Narrador ===
      nr('narrador', `The fight is heating up! Who will be left standing?`),
      nr('narrador', `Two fighters face to face! This will be epic!`),
      nr('narrador', `The crowd holds its breath! Who attacks first?`),
      nr('narrador', `Wow! What an incredible punch!`),
      nr('narrador', `Firm defense! But for how long?`),
      nr('narrador', `They're running out of breath! Who is stronger?`),
      nr('narrador', `This is the best fight of the night!`),
      nr('narrador', `The crowd goes wild! The fight isn't over yet!`),

      // === Chamadas para a live ===
      d('cta', `${n2}! Follow us to get more power!`, `Agreed, ${n1}! Everybody follow!`),
      d('cta', `Hey, ${n2}! Haven't you all followed yet?`, `Follow already, ${n1}! It's free!`),
      d('cta', `${n2}! Call your friends to watch!`, `The more people, the more fun, ${n1}!`),
      d('cta', `Whoever hasn't followed yet, follow now!`, `That way you won't miss a single fight, ${n1}!`),
      d('cta', `${n2}! Share this live!`, `Let's go, ${n1}! Let's make it blow up!`),
      d('cta', `Look, new people arrived! Say hi!`, `Hi! Don't forget to follow!`),
      d('cta', `${n2}! Comment down below!`, `Let's interact, ${n1}! Don't stay quiet!`),
      nr('cta', `Follow this profile to watch incredible fights every day! Don't miss out!`),

      // === Vida ===
      d('vida', `${n2}! Which season do you prefer?`, `The season of victory, ${n1}! All year long!`),
      d('vida', `I want to go to the beach!`, `Victory Beach, ${n1}?`),
      d('vida', `It rained hard today!`, `Rain won't put out my fire, ${n1}!`),
      d('vida', `${n2}! Do you like cooking?`, `I cook up strategies to beat you, ${n1}!`),
      d('vida', `I just worked out!`, `The best workout is fighting, ${n1}!`),
      d('vida', `${n2}! Are you afraid of ghosts?`, `It's the ghosts that are afraid of me, ${n1}!`),
      d('vida', `I had a strange dream!`, `Did you dream you beat me, ${n1}? Ha ha!`),
      d('vida', `I like the sunrise!`, `The sunset is better, ${n1}! It looks like our victory!`),

      // === Esporte ===
      d('esporte', `${n2}! Do you like soccer?`, `I do! But fighting is more exciting, ${n1}!`),
      d('esporte', `What's your team?`, `The champions' team, ${n1}!`),
      d('esporte', `${n2}! Have you ever watched a UFC fight?`, `This is our UFC, ${n1}!`),
      d('esporte', `I like to run in the morning!`, `Running from defeat, ${n1}? Ha ha!`),
      d('esporte', `${n2}! Volleyball or basketball?`, `Fighting! Best sport, ${n1}!`),
      d('esporte', `Who is your favorite athlete?`, `You, ${n1}! Just kidding!`),
      d('esporte', `${n2}! Do you like swimming?`, `I swim in the sea of victory, ${n1}!`),
      d('esporte', `I'm going to do a thousand push-ups!`, `Do them with me first, ${n1}!`),

      // === Tecnologia ===
      d('tech', `${n2}! Do you know artificial intelligence?`, `I do! It helps us fight, ${n1}!`),
      d('tech', `Technology keeps getting more advanced!`, `But human grit comes first, ${n1}!`),
      d('tech', `${n2}! Do you have TikTok?`, `I do! And now we're live, ${n1}!`),
      d('tech', `My phone battery just died!`, `Your grit can't run out, ${n1}!`),
      d('tech', `${n2}! Do you like editing videos?`, `I edit victory videos, ${n1}!`),
      d('tech', `I want to learn to program!`, `Program a new move, ${n1}!`),

      // === Brasil ===
      d('brasil', `${n2}! Where are you from?`, `From the ring, ${n1}!`),
      d('brasil', `What's your favorite food?`, `Champion's feijoada, ${n1}!`),
      d('brasil', `${n2}! Do you like Brazilian cheese bread?`, `I do! It gives strength, ${n1}!`),
      d('brasil', `I miss home!`, `Here in the ring is our home, ${n1}!`),
      d('brasil', `${n2}! Do you prefer samba or forró?`, `Fighting music, ${n1}!`),
      d('brasil', `What's your favorite Brazilian song?`, `The one with grit, ${n1}!`),
      d('brasil', `${n2}! Have you been to Rio de Janeiro?`, `I have! But this ring is more exciting, ${n1}!`),
      d('brasil', `Brazil is beautiful, right?`, `The most beautiful, ${n1}! Just like our fight!`),

      // === Dicas ===
      d('dicas', `${n2}! What's the tip to win?`, `Never give up, ${n1}!`),
      d('dicas', `How do I get strong?`, `Always train, ${n1}! Just like us!`),
      d('dicas', `${n2}! Have you ever failed?`, `I have! But I got up again, ${n1}!`),
      d('dicas', `I need some motivation!`, `You're already here, ${n1}! That's a lot!`),
      d('dicas', `${n2}! How do you face a strong opponent?`, `Focus and calm, ${n1}!`),
      d('dicas', `I lose a lot!`, `Losing is learning, ${n1}! Get up again!`),
      d('dicas', `${n2}! What's the secret to victory?`, `Confidence, ${n1}! Like yours right now!`),
      d('dicas', `${n2}! You inspire me!`, `You inspire me too, ${n1}!`),

      // === Empolgação ===
      d('hype', `${n2}! WE CAN DO IT!`, `WE REALLY CAN, ${n1}!`),
      d('hype', `WHO IS STRONG?`, `WE ARE STRONG, ${n1}!`),
      d('hype', `${n2}! COME ON!`, `COME ON TOO, ${n1}!`),
      d('hype', `LET'S ALWAYS KEEP GOING!`, `NO DOUBT, ${n1}!`),
      d('hype', `${n2}! NO FEAR!`, `I WAS NEVER AFRAID, ${n1}!`),
      d('hype', `WE ARE REAL FIGHTERS!`, `REAL ONES, ${n1}!`),
      d('hype', `${n2}! SHOWTIME!`, `LET'S GO, ${n1}!`),
      d('hype', `WHO IS THE CHAMPION?`, `WE ARE, ${n1}!`),

      // === Absurdo ===
      d('absurdo', `${n2}! I forgot my own name!`, `Your name is defeat, ${n1}! Ha ha!`),
      d('absurdo', `Today I met an alien!`, `Even aliens are afraid of you, ${n1}!`),
      d('absurdo', `${n2}! Can you fly?`, `I can! I fly high, ${n1}!`),
      d('absurdo', `I have superpowers!`, `The superpower of losing, ${n1}? Ha ha!`),
      d('absurdo', `${n2}! Are you a robot?`, `A champion robot, ${n1}!`),
      d('absurdo', `I read minds!`, `Then read this: I'm going to win, ${n1}!`),
      d('absurdo', `${n2}! Did you come from the future?`, `From a future full of victories, ${n1}!`),
      d('absurdo', `I want to be a superhero!`, `Superhero of the ring, ${n1}!`),

      // === Interação com a plateia ===
      nr('interativo', `Whoever is watching, who is your favorite? Tell us in the chat!`),
      nr('interativo', `Whoever just arrived, don't forget to follow! It's free!`),
      nr('interativo', `Let's get the chat moving! Who wants to see a new move?`),
      nr('interativo', `Want to see an even more exciting fight? Call your friends!`),
      nr('interativo', `Is anyone watching while eating something? Careful not to choke!`),
      nr('interativo', `Whoever hasn't followed yet, follow now! You won't want to miss out later!`),
      nr('interativo', `You're the best! Thanks for watching!`),
      nr('interativo', `Want to see an epic fight? Stay with us!`),
      nr('interativo', `Whoever likes fighting, share this live with your friends!`),

      // === Hora ===
      d('hora', `I'm sleepy!`, `Don't sleep, ${n1}! The fight isn't over yet!`),
      d('hora', `Time went by fast!`, `Because it's fun, ${n1}!`),
      d('hora', `${n2}! We fought for a long time!`, `It's not over yet, ${n1}!`),
      d('hora', `${n2}! Shall we rest a bit?`, `We rest after winning, ${n1}!`),

      // === Perguntas para a plateia ===
      nr('pergunta', `What do you prefer: fast attack or firm defense?`),
      nr('pergunta', `Who has seen a more exciting fight than this one?`),
      nr('pergunta', `If you were in the ring, which character would you pick?`),
      nr('pergunta', `In your opinion, who is going to win?`),
      nr('pergunta', `Which arena do you want to see now?`),
      nr('pergunta', `Whoever has been watching since the start, how loyal!`),
      nr('pergunta', `Did you like the last fight?`),
      nr('pergunta', `Whoever just joined, where are you from?`),
    ],
  };

  const de = {
    idiomaNome: 'Deutsch',
    numero: 'de-DE',

    // ----- Vozes do navegador (alemão) -----
    vozLang: 'de-DE',
    vozPrefixo: /^de/i,
    vozRegiao: /de[-_]DE/i,
    vozFem: /anna|petra|helena|hedda|katja|amala|seraphina|vicki|marlene|google deutsch|female|weiblich/i,
    vozMasc: /markus|yannick|viktor|stefan|conrad|killian|florian|hans|male|männlich/i,
    vozesMascPreferidas: ['Microsoft Conrad', 'Microsoft Stefan', 'Microsoft Killian', 'Markus', 'Yannick', 'Viktor'],
    vozesFemPreferidas: ['Google Deutsch', 'Microsoft Katja', 'Microsoft Hedda', 'Microsoft Amala', 'Anna', 'Petra'],

    // ----- Tela e HUD fixos -----
    subtitulo: 'Schubs alle aus der Arena!',
    carregando: 'Wird geladen …',
    arenaCarregada: 'Arena geladen',
    rotuloJogadores: 'Spieler',
    rotuloVivos: 'übrig',
    avisoIA: 'Dieses Spiel enthält KI-generierte Elemente',
    placarTitulo: 'Siege / Punkte',
    guiaAutoTitulo: 'AUTOMATISCH DABEI',
    guiaAutoDesc: 'Im Live = du spielst mit!',
    guiaComentarTitulo: 'KOMMENTIER irgendwas',
    guiaComentarDesc: 'Schubs deinen Gegner!',
    guiaRitmoTitulo: 'LIKE oder „schnell“ schreiben',
    guiaRitmoDesc: 'Dein Angriff wird stärker!',
    somAviso: '🔇 Tipp auf den Bildschirm, um den Ton einzuschalten',

    // ----- Indicador do narrador -----
    narradorPronto: 'Sprecher bereit',
    narradorGerando: 'Spruch wird erstellt …',
    narradorFalando: 'Spricht …',
    narradorLimite: 'Limit erreicht',
    narradorErroServico: 'Dienstfehler',
    narradorErro: 'Fehler',
    narradorDesligadoLimite: 'Sprecher aus: Test-Budget aufgebraucht',

    // ----- Rodada -----
    rodadaAguardando: 'WARTEN',
    bannerAguardando: 'WARTEN',
    bannerAguardandoSub: 'Warten auf Kämpfer …',
    rodada: (n) => `RUNDE ${n}`,
    preparem: 'Macht euch bereit!',
    ja: 'LOS!',
    luta: 'KAMPF!',
    venceu: (nome) => `${nome} GEWINNT!`,
    venceuSub: (vitorias, pontos) => `${vitorias} ${vitorias === 1 ? 'Sieg' : 'Siege'} – ${pontos} ${pontos === 1 ? 'Punkt' : 'Punkte'}`,
    empate: 'REMIS!',
    empateSub: 'Keiner mehr in der Arena …',
    proximaRodada: 'NÄCHSTE RUNDE',
    placarVitorias: (v) => `${v}S`,

    // ----- Avisos -----
    entrouArena: (n) => `<strong>${n}</strong> ist in der Arena!`,
    entrouArenaSimples: (n) => `${n} ist in der Arena!`,
    empurrouFora: (quem, vitima) => `<strong>${quem}</strong> schubst <strong>${vitima}</strong> raus!`,
    caiu: (n) => `<strong>${n}</strong> ist rausgefallen!`,
    golpes: (emoji, n, fator) => `${emoji} <strong>${n}</strong>: Schläge x${fator}`,
    entrouComo: (n, personagem) => `<strong>${n}</strong> ist${personagem ? ` als ${personagem}` : ''} dabei! 🎮`,
    empurrou: (n, alvo) => `<strong>${n}</strong> schubst ${alvo}!`,
    meteoroAviso: (n) => `☄️ <strong>${n}</strong> ruft einen METEOR!`,
    tornadoAviso: (n) => `🌪️ <strong>${n}</strong> entfesselt einen TORNADO!`,
    atacou: (n, alvo) => `⚡ <strong>${n}</strong> greift <strong>${alvo}</strong> an!`,
    slamAviso: (n) => `⚡ <strong>${n}</strong> haut einen BODENSCHLAG raus!`,
    forcaExtra: (n) => `❤️ <strong>${n}</strong> kriegt EXTRA-POWER!`,
    seguiuEntrou: (n) => `<strong>${n}</strong> folgt und ist dabei! 👊`,
    seguiu: (n) => `⭐ <strong>${n}</strong> folgt! +30 % POWER!`,
    compartilhou: (n) => `🛡️ <strong>${n}</strong> teilt! Tempo + Schild!`,
    arenaAviso: (nome) => `Arena: ${nome}`,
    conectadoLive: (sala) => `Live verbunden! Raum: ${sala}`,
    conexao: (erro) => `Verbindung: ${erro}`,
    erro: (erro) => `Fehler: ${erro}`,
    espectadoresEncontrados: (n) => `${n} Zuschauer gefunden!`,
    conectadoA: (u) => `Verbunden mit @${u}!`,
    conectandoAuto: (u) => `Verbinde automatisch mit @${u} …`,
    apagandoJogadores: 'Alte Spieler werden entfernt …',

    efeitos: { vip: 'METEOR-WIRBEL', big: 'SCHOCKWELLE', medium: 'BODENSCHLAG', small: 'KRAFTSCHUB' },
    palavrasCartum: ['ZACK!', 'BUMM!', 'WUMMS!', 'KLATSCH!'],
    golpesPlaca: (fator) => `SCHLÄGE x${fator}`,
    cameraModos: { dramatic: 'dramatisch', orbit: 'Rundflug', follow: 'Verfolgung', cinematic: 'Kino', low_orbit: 'Tiefflug' },
    arenasCartum: { blue_sky: 'Tag', sunset: 'Sonnenuntergang', night: 'Nacht', forest: 'Wald', desert: 'Bonbon' },
    arenasClassico: { blue_sky: 'Blauer Himmel', sunset: 'Sonnenuntergang', night: 'Nacht', forest: 'Wald', desert: 'Wüste' },
    personagens: { FAISCA: 'Funke', SOMBRA: 'Schatten', PARAFUSO: 'Bolzen', APITO: 'Pfiff', BOLOTA: 'Eichel', COMETA: 'Komet' },

    alguem: 'Jemand',
    eMais: (n) => ` und ${n} weitere`,

    // ----- Anunciante -----
    anuncioRodada: (r) => `Runde ${r}! Macht euch bereit! Kämpft!`,
    anuncioVencedor1: 'Und gewonnen hat …',
    anuncioVencedor2: (n) => `${n}!`,
    anuncioVencedor3: (n) => `Glückwunsch, ${n}! Champion im Battle Ring!`,
    anuncioEmpate: 'Unentschieden! Keiner hat überlebt! Der Kampf endet ausgeglichen!',
    anuncioPresente: {
      vip: [
        (n, e) => `${n} zündet ${e}! Alle fliegen!`,
        (n, e) => `${n} mit ${e}! Unglaublich!`,
        (n, e) => `${n} setzt ${e} ein! Was für eine Power!`,
      ],
      big: [
        (n, e) => `${n} zündet ${e}! Was für eine Kraft!`,
        (n, e) => `${n} mit ${e}! Stark!`,
        (n, e) => `${n} setzt ${e} ein! Krass!`,
      ],
      medium: [
        (n, e) => `${n} zündet ${e}! Nice!`,
        (n, e) => `${n} mit ${e}! Gut gemacht!`,
        (n, e) => `${n} setzt ${e} ein! Angriff!`,
      ],
      small: [
        (n, e) => `${n} kriegt ${e}!`,
        (n, e) => `${n} mit ${e}!`,
        (n, e) => `${n} zündet ${e}!`,
      ],
    },
    anuncioEliminacao: [
      (n) => `${n} ist raus!`,
      (n) => `${n} hat den Ring verlassen!`,
      (n) => `${n} ist gefallen!`,
      (n) => `${n} liegt am Boden und kommt nicht mehr hoch!`,
    ],
    anuncioEntrou: (n) => `${n} steigt in den Ring!`,
    anuncioSeguiu: (n) => `${n} folgt jetzt! Die Power steigt!`,
    anuncioTeste: 'Meine Damen und Herren! Willkommen im Battle Ring! Möge der Kampf beginnen!',

    // ----- Conversa entre lutadores -----
    // Mesma ordem e mesmas categorias do inglês. A categoria 'brasil' virou referências à Alemanha.
    dialogos: (n1, n2, ctx, c, d, nr) => [
      // === Begrüßung ===
      d('saudacao', `Hey, ${n2}! Bereit für den Kampf?`, `Bereit, ${n1}! Ich verliere nicht!`),
      d('saudacao', `${n2}! Traust du dich gegen mich?`, `Na klar, ${n1}! Los geht's!`),
      d('saudacao', `Wow, ${n2} sieht heute stark aus!`, `Danke, ${n1}! Du auch!`),
      d('saudacao', `Willkommen im Ring, ${n2}!`, `Bereit für die Keilerei, ${n1}!`),
      d('saudacao', `${n2}! Lange nicht gesehen!`, `Stimmt, ${n1}! Ich hab das Kämpfen vermisst!`),
      d('saudacao', `Endlich sehen wir uns wieder, ${n2}!`, `Diesmal gewinne ich, ${n1}!`),
      d('saudacao', `${n2}! Du hast heute eine ganz andere Energie!`, `Ich bin bei hundert Prozent, ${n1}!`),
      d('saudacao', `Hey, ${n2}! Hast du dich aufgewärmt?`, `Hab ich, ${n1}! Die Muskeln sind bereit!`),
      d('saudacao', `${n2}! Schön, gegen dich zu kämpfen!`, `Ganz meinerseits, ${n1}! Das wird lustig!`),
      d('saudacao', `${n2}! Lass uns den Leuten eine Show liefern!`, `Abgemacht, ${n1}! Showtime!`),

      // === Herausforderung ===
      d('desafio', `${n2}! Komm her! Lauf nicht weg!`, `Ich lauf nicht weg, ${n1}! Mach dich bereit zu verlieren!`),
      d('desafio', `Wer will gegen mich kämpfen?`, `Ich, ${n1}! Los geht's!`),
      d('desafio', `${n2}! Mach dich bereit!`, `Bin längst bereit, ${n1}!`),
      d('desafio', `${n2}! Bist du sicher, dass du gegen mich antreten willst?`, `Absolut sicher, ${n1}!`),
      d('desafio', `Ich kenne keine Gnade, ${n2}!`, `Ich auch nicht, ${n1}!`),
      d('desafio', `${n2}! Schau dir meinen Schlag an!`, `Meiner ist stärker, ${n1}!`),
      d('desafio', `${n2}! Aber nicht weinen, okay?`, `Ich weine nie, ${n1}!`),
      d('desafio', `Heute gehört der Sieg mir, ${n2}!`, `Träum weiter, ${n1}! Heute ist mein Tag!`),
      d('desafio', `${n2}! Dieser Ring gehört mir!`, `Das werden wir ja sehen, ${n1}!`),
      d('desafio', `Ich weiche keinen Schritt zurück, ${n2}!`, `Versuch's ruhig, ${n1}!`),

      // === Smalltalk ===
      d('conversa', `Was für ein schöner Tag, ${n2}!`, `Perfekt für eine Keilerei, ${n1}!`),
      d('conversa', `${n2}! Was isst du nach dem Kampf?`, `Einen gut gewürzten Sieg, ${n1}!`),
      d('conversa', `Wer gewinnt heute wohl?`, `Ich, ${n1}! Ganz klar!`),
      d('conversa', `${n2}! Hast du trainiert?`, `Hab ich, ${n1}! Ich zeig's dir!`),
      d('conversa', `${n2}! Bist du Frühaufsteher oder Nachteule?`, `Team Kampf, ${n1}!`),
      d('conversa', `Ich hab heute ein gutes Gefühl!`, `Ein Gefühl von Niederlage, ${n1}? Haha!`),
      d('conversa', `${n2}! Glaubst du an Schicksal?`, `Klar! Und meins ist der Sieg, ${n1}!`),
      d('conversa', `Heute stehen die Sterne auf meiner Seite!`, `Die Sterne mögen die Stärksten, ${n1}!`),
      d('conversa', `${n2}! Hattest du schon mal einen komischen Traum?`, `Ich hab geträumt, dass ich dich besiege, ${n1}!`),
      d('conversa', `Ich liebe den Geruch von diesem Ring!`, `Das ist der Geruch des Sieges, ${n1}!`),
      d('conversa', `${n2}! Wer ist dein Vorbild?`, `Die Champions, ${n1}! So wie ich!`),

      // === Motivation ===
      d('motivacao', `Auf geht's, ${n2}! Mit Mut!`, `Mit Mut, ${n1}! Wir schaffen das!`),
      d('motivacao', `${n2}! Gib nicht auf!`, `Niemals, ${n1}!`),
      d('motivacao', `Wer will Champion werden?`, `Ich, ${n1}! Ganz sicher ich!`),
      d('motivacao', `${n2}! Zeig, was du draufhast!`, `Pass gut auf, ${n1}!`),
      d('motivacao', `Lass uns fair kämpfen!`, `Abgemacht, ${n1}! Fair Play!`),
      d('motivacao', `${n2}! Gib dein Bestes!`, `Immer, ${n1}! Hundert Prozent!`),
      d('motivacao', `Die Starken gewinnen!`, `Dann gewinne ich, ${n1}!`),
      d('motivacao', `${n2}! Keine Angst!`, `Ich hatte nie Angst, ${n1}!`),

      // === Reaktion auf den Kampf ===
      d('reacao', `Wow, ${n2} dominiert!`, `Ich bin halt richtig stark, ${n1}!`, c.dominated),
      d('reacao', `${n2}! Du hast kaum noch Leben!`, `Ich schlag dich trotzdem, ${n1}!`, c.lowHp),
      d('reacao', `Was für ein ausgeglichener Kampf!`, `Es ist noch nicht vorbei, ${n1}!`, c.close),
      d('reacao', `${n2}! Du bist so stark!`, `Hartes Training, ${n1}!`),
      d('reacao', `Das war knapp!`, `Glück gehabt, ${n1}! Aber das hält nicht lange!`),
      d('reacao', `${n2}! Was für eine starke Abwehr!`, `Dein Angriff ist auch nicht schlecht, ${n1}!`),
      d('reacao', `Wer fällt wohl zuerst?`, `Ich bestimmt nicht, ${n1}!`, c.bothLow),
      d('reacao', `${n2}! Du bist schwer zu knacken!`, `Du auch, ${n1}! Alles ausgeglichen!`, c.close),
      d('reacao', `Schöner Schlag, ${n2}!`, `Danke, ${n1}! Da kommt noch mehr!`),
      d('reacao', `Ich wäre fast gefallen!`, `Vorsicht, ${n1}! Ich schone dich nicht!`),
      d('reacao', `${n2}! Was für eine Ausdauer!`, `Ich kann den ganzen Tag, ${n1}!`),
      d('reacao', `Dieser Kampf wird legendär!`, `Auf jeden Fall, ${n1}!`),
      d('reacao', `Was für ein schneller Konter!`, `Champion-Reflexe, ${n1}!`),
      d('reacao', `Wer ist denn jetzt stärker?`, `Ist doch klar, ${n1}! Ich!`, c.close),

      // === Arena ===
      d('arena', `Was für eine coole Arena, ${n2}!`, `Perfekt für einen epischen Kampf, ${n1}!`),
      d('arena', `${n2}! Magst du diese Arena?`, `Klar! Aber Gewinnen mag ich noch mehr, ${n1}!`),
      d('arena', `Die Stimmung hier ist anders!`, `Viel spannender, ${n1}!`),
      d('arena', `${n2}! Diese Arena bringt Glück!`, `Glück für wen, ${n1}? Haha!`),
      d('arena', `Was für ein schönes Licht!`, `Perfekt für den finalen Kampf, ${n1}!`),
      d('arena', `${n2}! Diese Arena hat eine besondere Energie!`, `Spür ich auch, ${n1}!`),

      // === Humor ===
      d('humor', `${n2}! Was hast du gegessen, dass du so stark bist?`, `Ich hab Mut gefrühstückt, ${n1}!`),
      d('humor', `Ich hab vergessen, einen Snack mitzubringen!`, `Deine Niederlage ist der Snack, ${n1}! Haha!`),
      d('humor', `${n2}! Hast du eine Geheimtechnik?`, `Hab ich! Aber die ist geheim, ${n1}!`),
      d('humor', `Wenn ich gewinne, zahlst du den Snack!`, `Wenn ich gewinne, zahlst du, ${n1}!`),
      d('humor', `${n2}! Hast du schon mal verloren?`, `Schon! Aber nie gegen dich, ${n1}!`),
      d('humor', `Mir fällt gerade ein, ich hab später noch einen Termin!`, `Einen Termin mit der Niederlage, ${n1}? Haha!`),
      d('humor', `${n2}! Wie bist du so schnell?`, `Geheimnis, ${n1}! Und ich kann noch schneller!`),
      d('humor', `Ich wäre gerade fast eingeschlafen!`, `Schlaf dich nach der Niederlage aus, ${n1}!`),
      d('humor', `${n2}! Was sind das für Sneaker?`, `Champion-Sneaker, ${n1}!`),
      d('humor', `Als Team könnte uns keiner schlagen!`, `Aber wir sind Rivalen, ${n1}! Also gewinne ich!`),

      // === Publikum ===
      d('plateia', `So viele Leute schauen zu, ${n2}!`, `Dann liefern wir eine Show, ${n1}!`),
      d('plateia', `${n2}! Sag Hallo zu den Zuschauern!`, `Hallo, ihr alle! Danke fürs Zuschauen!`),
      d('plateia', `Wen wollen die Zuschauer gewinnen sehen?`, `Die wählen mich, ${n1}!`),
      d('plateia', `${n2}! Lass uns für sie kämpfen!`, `Auf jeden Fall, ${n1}! Showtime!`),
      d('plateia', `Schau mal, neue Leute sind da!`, `Willkommen! Viel Spaß beim Kampf!`),
      d('plateia', `${n2}! Wir dürfen die Zuschauer nicht enttäuschen!`, `Niemals! Das ist für euch alle!`),

      // === Live-Dauer ===
      d('tempo', `Wir sind schon ${ctx.streamMinutes} Minuten live!`, `Die Zeit vergeht, wenn man Spaß hat, ${n1}!`, ctx.streamMinutes > 10),
      d('tempo', `${n2}! Kannst du noch?`, `Für immer, ${n1}!`, ctx.streamMinutes > 30),
      d('tempo', `Was für eine lange Nacht!`, `Lang und spannend, ${n1}!`),
      d('tempo', `${n2}! Wir sind noch nicht fertig!`, `Wir haben noch nicht mal angefangen, ${n1}!`),
      d('tempo', `Ich werde müde!`, `Gib nicht auf, ${n1}! Wir schaffen das!`, ctx.streamMinutes > 60),
      d('tempo', `${n2}! Ist das hier ein Marathon?`, `Ein Rennen zum Sieg, ${n1}!`, ctx.streamMinutes > 45),

      // === Essen und Alltag ===
      d('cotidiano', `${n2}! Hast du Hunger?`, `Hunger auf den Sieg, ${n1}!`),
      d('cotidiano', `Heute gab's bei mir Schnitzel mit Pommes!`, `Champion-Essen, ${n1}!`),
      d('cotidiano', `${n2}! Was willst du trinken?`, `Einen eiskalten Sieg, ${n1}!`),
      d('cotidiano', `Ich hätte Lust auf einen Kaffee!`, `Champion-Kaffee, ${n1}!`),
      d('cotidiano', `${n2}! Magst du Musik?`, `Klar! Kampfmusik, ${n1}!`),
      d('cotidiano', `Ich hab heute einen richtig guten Song gehört!`, `Das ist unser Titelsong, ${n1}!`),
      d('cotidiano', `${n2}! Hast du ein Haustier?`, `Klar! Es heißt Kampfgeist, ${n1}!`),
      d('cotidiano', `Nach dem Kampf will ich verreisen!`, `Reisen wie ein Champion, ${n1}!`),
      d('cotidiano', `${n2}! Was ist dein Lieblingsfilm?`, `Ein Actionfilm! Genau wie unser Kampf, ${n1}!`),
      d('cotidiano', `Ich mag Regen!`, `Regen bringt Glück, ${n1}!`),
      d('cotidiano', `${n2}! Wann bist du aufgestanden?`, `Genau rechtzeitig für den Sieg, ${n1}!`),
      d('cotidiano', `Ich hab heute ein süßes Kätzchen gesehen!`, `Keine Katze ist süßer als ich, ${n1}!`),
      d('cotidiano', `${n2}! Lieber Kaffee oder Tee?`, `Lieber Mut, ${n1}!`),
      d('cotidiano', `Ich komme gerade vom Training!`, `Das beste Training ist der Kampf, ${n1}!`),

      // === Games ===
      d('games', `${n2}! Das sieht aus wie ein Fighting Game!`, `Das ist besser als jedes Game, ${n1}!`),
      d('games', `Wenn das ein Game wäre, wären wir schon beim Bossfight!`, `Ich bin der Boss, ${n1}!`),
      d('games', `${n2}! Was zockst du so?`, `Das Spiel des Lebens, ${n1}! Und ich gewinne!`),
      d('games', `Wir brauchen eine Kombo!`, `Jeder seine eigene, ${n1}!`),
      d('games', `${n2}! Bist du Spieler eins oder zwei?`, `Immer Spieler eins, ${n1}!`),
      d('games', `Das sieht aus wie der Endboss!`, `Und ich gewinne, ${n1}!`),
      d('games', `${n2}! Benutzt du einen Cheatcode?`, `Mein Code heißt Training, ${n1}!`),
      d('games', `Das Spiel ist noch nicht vorbei, ${n2}!`, `Es gibt noch ein Continue, ${n1}!`),

      // === Erzähler ===
      nr('narrador', `Der Kampf wird heiß! Wer bleibt am Ende stehen?`),
      nr('narrador', `Zwei Kämpfer, Auge in Auge! Das wird episch!`),
      nr('narrador', `Alle halten den Atem an! Wer greift zuerst an?`),
      nr('narrador', `Wow! Was für ein unglaublicher Schlag!`),
      nr('narrador', `Starke Abwehr! Aber wie lange noch?`),
      nr('narrador', `Denen geht die Puste aus! Wer ist stärker?`),
      nr('narrador', `Das ist der beste Kampf des Abends!`),
      nr('narrador', `Die Menge tobt! Der Kampf ist noch nicht vorbei!`),

      // === Aufrufe fürs Live ===
      d('cta', `${n2}! Folgt uns für mehr Power!`, `Genau, ${n1}! Alle folgen!`),
      d('cta', `Hey, ${n2}! Folgen die etwa noch nicht?`, `Na los, Leute, folgt jetzt! Kostet ja nichts!`),
      d('cta', `${n2}! Ruf deine Freunde zum Zuschauen!`, `Je mehr Leute, desto mehr Spaß, ${n1}!`),
      d('cta', `Wer noch nicht folgt: jetzt folgen!`, `Dann verpasst ihr keinen Kampf mehr, ${n1}!`),
      d('cta', `${n2}! Teilt dieses Live!`, `Los, ${n1}! Lass es explodieren!`),
      d('cta', `Schau, neue Leute sind da! Sagt Hallo!`, `Hallo! Vergesst nicht zu folgen!`),
      d('cta', `${n2}! Schreibt was in die Kommentare!`, `Macht mit, ${n1}! Nicht stumm bleiben!`),
      nr('cta', `Folgt diesem Profil für krasse Kämpfe jeden Tag! Nichts verpassen!`),

      // === Leben ===
      d('vida', `${n2}! Welche Jahreszeit magst du am liebsten?`, `Die Siegeszeit, ${n1}! Das ganze Jahr!`),
      d('vida', `Ich will an den Strand!`, `An den Siegesstrand, ${n1}?`),
      d('vida', `Heute hat es heftig geregnet!`, `Regen löscht mein Feuer nicht, ${n1}!`),
      d('vida', `${n2}! Kochst du gern?`, `Ich koche Strategien, um dich zu besiegen, ${n1}!`),
      d('vida', `Ich war gerade beim Workout!`, `Das beste Workout ist der Kampf, ${n1}!`),
      d('vida', `${n2}! Hast du Angst vor Geistern?`, `Die Geister haben Angst vor mir, ${n1}!`),
      d('vida', `Ich hatte einen komischen Traum!`, `Hast du geträumt, dass du mich besiegst, ${n1}? Haha!`),
      d('vida', `Ich mag den Sonnenaufgang!`, `Der Sonnenuntergang ist schöner, ${n1}! Der sieht aus wie unser Sieg!`),

      // === Sport ===
      d('esporte', `${n2}! Magst du Fußball?`, `Klar! Aber Kämpfen ist spannender, ${n1}!`),
      d('esporte', `Welcher ist dein Verein?`, `Der Verein der Champions, ${n1}!`),
      d('esporte', `${n2}! Hast du schon mal einen UFC-Kampf gesehen?`, `Das hier ist unser UFC, ${n1}!`),
      d('esporte', `Ich gehe gern morgens joggen!`, `Rennst du vor der Niederlage weg, ${n1}? Haha!`),
      d('esporte', `${n2}! Volleyball oder Basketball?`, `Kämpfen! Bester Sport, ${n1}!`),
      d('esporte', `Wer ist dein Lieblingssportler?`, `Du, ${n1}! War nur Spaß!`),
      d('esporte', `${n2}! Schwimmst du gern?`, `Ich schwimme im Meer der Siege, ${n1}!`),
      d('esporte', `Ich mache tausend Liegestütze!`, `Mach sie erst mal mit mir, ${n1}!`),

      // === Technik ===
      d('tech', `${n2}! Kennst du dich mit künstlicher Intelligenz aus?`, `Klar! Die hilft uns beim Kämpfen, ${n1}!`),
      d('tech', `Die Technik wird immer krasser!`, `Aber Kampfgeist kommt zuerst, ${n1}!`),
      d('tech', `${n2}! Hast du TikTok?`, `Klar! Und jetzt sind wir live, ${n1}!`),
      d('tech', `Mein Handyakku ist gerade leer!`, `Dein Kampfgeist darf nicht leer werden, ${n1}!`),
      d('tech', `${n2}! Schneidest du gern Videos?`, `Ich schneide Siegesvideos, ${n1}!`),
      d('tech', `Ich will programmieren lernen!`, `Programmier dir eine neue Technik, ${n1}!`),

      // === Deutschland (im Englischen: Brasilien) ===
      d('brasil', `${n2}! Wo kommst du her?`, `Aus dem Ring, ${n1}!`),
      d('brasil', `Was ist dein Lieblingsessen?`, `Champion-Currywurst, ${n1}!`),
      d('brasil', `${n2}! Magst du Brezeln?`, `Klar! Die geben Kraft, ${n1}!`),
      d('brasil', `Ich vermisse mein Zuhause!`, `Hier im Ring sind wir zu Hause, ${n1}!`),
      d('brasil', `${n2}! Lieber Schlager oder Techno?`, `Kampfmusik, ${n1}!`),
      d('brasil', `Was ist dein deutsches Lieblingslied?`, `Das mit dem meisten Kampfgeist, ${n1}!`),
      d('brasil', `${n2}! Warst du schon mal in Berlin?`, `Klar! Aber dieser Ring ist spannender, ${n1}!`),
      d('brasil', `Deutschland ist schön, oder?`, `Wunderschön, ${n1}! Genau wie unser Kampf!`),

      // === Tipps ===
      d('dicas', `${n2}! Was ist der Tipp zum Gewinnen?`, `Niemals aufgeben, ${n1}!`),
      d('dicas', `Wie werde ich stark?`, `Immer trainieren, ${n1}! So wie wir!`),
      d('dicas', `${n2}! Bist du schon mal gescheitert?`, `Klar! Aber ich bin wieder aufgestanden, ${n1}!`),
      d('dicas', `Ich brauche etwas Motivation!`, `Du bist schon hier, ${n1}! Das ist viel wert!`),
      d('dicas', `${n2}! Wie gehst du mit einem starken Gegner um?`, `Fokus und Ruhe, ${n1}!`),
      d('dicas', `Ich verliere ziemlich oft!`, `Verlieren heißt lernen, ${n1}! Steh wieder auf!`),
      d('dicas', `${n2}! Was ist das Geheimnis des Sieges?`, `Selbstvertrauen, ${n1}! So wie deins gerade!`),
      d('dicas', `${n2}! Du inspirierst mich!`, `Du mich auch, ${n1}!`),

      // === Hype ===
      d('hype', `${n2}! WIR SCHAFFEN DAS!`, `UND OB WIR DAS SCHAFFEN, ${n1}!`),
      d('hype', `WER IST STARK?`, `WIR SIND STARK, ${n1}!`),
      d('hype', `${n2}! KOMM SCHON!`, `KOMM DU AUCH, ${n1}!`),
      d('hype', `IMMER WEITER!`, `OHNE ZWEIFEL, ${n1}!`),
      d('hype', `${n2}! KEINE ANGST!`, `ICH HATTE NIE ANGST, ${n1}!`),
      d('hype', `WIR SIND ECHTE KÄMPFER!`, `GANZ ECHTE, ${n1}!`),
      d('hype', `${n2}! SHOWTIME!`, `LOS GEHT'S, ${n1}!`),
      d('hype', `WER IST DER CHAMPION?`, `WIR, ${n1}!`),

      // === Absurd ===
      d('absurdo', `${n2}! Ich hab meinen eigenen Namen vergessen!`, `Du heißt Niederlage, ${n1}! Haha!`),
      d('absurdo', `Heute hab ich einen Alien getroffen!`, `Sogar Aliens haben Angst vor dir, ${n1}!`),
      d('absurdo', `${n2}! Kannst du fliegen?`, `Klar! Ich fliege ganz hoch, ${n1}!`),
      d('absurdo', `Ich hab Superkräfte!`, `Die Superkraft zu verlieren, ${n1}? Haha!`),
      d('absurdo', `${n2}! Bist du ein Roboter?`, `Ein Champion-Roboter, ${n1}!`),
      d('absurdo', `Ich kann Gedanken lesen!`, `Dann lies das: Ich gewinne, ${n1}!`),
      d('absurdo', `${n2}! Kommst du aus der Zukunft?`, `Aus einer Zukunft voller Siege, ${n1}!`),
      d('absurdo', `Ich will ein Superheld sein!`, `Superheld des Rings, ${n1}!`),

      // === Mit dem Publikum ===
      nr('interativo', `Ihr da draußen: Wer ist euer Favorit? Schreibt's in den Chat!`),
      nr('interativo', `Wer gerade erst reingekommen ist: Folgen nicht vergessen! Kostet nichts!`),
      nr('interativo', `Bringt den Chat in Bewegung! Wer will eine neue Technik sehen?`),
      nr('interativo', `Ihr wollt einen noch krasseren Kampf? Holt eure Freunde!`),
      nr('interativo', `Isst gerade jemand nebenbei? Pass auf, dass du dich nicht verschluckst!`),
      nr('interativo', `Wer noch nicht folgt, jetzt folgen! Sonst verpasst ihr später was!`),
      nr('interativo', `Ihr seid die Besten! Danke fürs Zuschauen!`),
      nr('interativo', `Ihr wollt einen epischen Kampf sehen? Bleibt dran!`),
      nr('interativo', `Wer Kämpfe liebt: Teilt dieses Live mit euren Freunden!`),

      // === Uhrzeit ===
      d('hora', `Ich bin müde!`, `Nicht einschlafen, ${n1}! Der Kampf ist noch nicht vorbei!`),
      d('hora', `Die Zeit ist schnell vergangen!`, `Weil's Spaß macht, ${n1}!`),
      d('hora', `${n2}! Wir kämpfen schon ewig!`, `Es ist noch nicht vorbei, ${n1}!`),
      d('hora', `${n2}! Sollen wir kurz Pause machen?`, `Pause machen wir nach dem Sieg, ${n1}!`),

      // === Fragen ans Publikum ===
      nr('pergunta', `Was ist euch lieber: schneller Angriff oder starke Abwehr?`),
      nr('pergunta', `Wer hat schon mal einen spannenderen Kampf gesehen?`),
      nr('pergunta', `Wenn ihr im Ring wärt, welchen Kämpfer würdet ihr nehmen?`),
      nr('pergunta', `Was meint ihr, wer gewinnt?`),
      nr('pergunta', `Welche Arena wollt ihr als Nächstes sehen?`),
      nr('pergunta', `Wer schon von Anfang an dabei ist: Respekt, so treu!`),
      nr('pergunta', `Hat euch der letzte Kampf gefallen?`),
      nr('pergunta', `Wer gerade dazugekommen ist: Wo kommt ihr her?`),
    ],
  };

  const TEXTOS = { en, de };
  const normalizar = (v) => {
    const s = String(v || '').trim().toLowerCase().slice(0, 2);
    return TEXTOS[s] ? s : '';
  };
  let pedido = '';
  try { pedido = new URLSearchParams(raiz.location ? raiz.location.search : '').get('lang'); } catch (e) { /* sem endereço */ }
  const IDIOMA = normalizar(pedido) || normalizar(raiz.LINGUA_PADRAO) || 'en';
  const T = TEXTOS[IDIOMA];

  // Preenche os elementos com data-t="chave" (textos fixos do HTML)
  function aplicarTextos(doc) {
    if (!doc || !doc.querySelectorAll) return;
    doc.querySelectorAll('[data-t]').forEach((el) => {
      const v = T[el.getAttribute('data-t')];
      if (typeof v === 'string') el.textContent = v;
    });
  }

  raiz.TEXTOS = TEXTOS;
  raiz.IDIOMA = IDIOMA;
  raiz.T = T;
  raiz.aplicarTextos = aplicarTextos;
  if (raiz.document && raiz.document.documentElement) raiz.document.documentElement.lang = IDIOMA;
})(typeof window !== 'undefined' ? window : globalThis);
