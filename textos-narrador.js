// Textos do narrador do servidor (falas prontas + regra de idioma do LLM), em inglês (en) e alemão (de).
// O idioma vem do pedido da página (campo "lang", que segue ?lang= do endereço) ou, sem ele, de LINGUA no .env.
// {campos} são trocados pelos dados do jogo (nome do jogador, personagem...).
// As falas de cada idioma ficam em cache separado em voice-cache/ (a chave do áudio inclui o idioma no alemão).

export const LINGUAS = ['en', 'de'];
export const normalizarLingua = (v) => {
  const s = String(v || '').trim().toLowerCase().slice(0, 2);
  return LINGUAS.includes(s) ? s : '';
};

// Falas prontas por evento
export const FIXED_LINES_POR_LINGUA = {
  en: {
    battle_ring_round_start: [
      'Attention, fighters! Another round is about to begin. Get ready!',
      'Take a deep breath! The ring is ready for another battle.',
      'Ladies and gentlemen, another round is about to begin! Who takes the glory today?',
    ],
    battle_ring_fight: [
      'Fight! May the strongest win!',
      'It has begun! Show what you can do!',
      'Go! The ring is yours!',
    ],
    battle_ring_elimination: [
      '{killer} knocked {victim} out of the ring! What a push!',
      '{victim} fell! {killer} shows no mercy!',
      '{victim} went flying out of the ring!',
      'There goes {victim}! Off the arena!',
      '{victim} is out! Ouch, that hurt!',
    ],
    battle_ring_winner: [
      '{winner} is the champion of this round! What a fight!',
      'Applause for {winner}! A well-earned win!',
      'The victory belongs to {winner}! Well done!',
    ],
    battle_ring_draw: [
      'A draw! Nobody is left standing. What a crazy round!',
      'Everybody fell! That gave me goosebumps!',
    ],
    battle_ring_shrink_warning: [
      'Careful! The ring is shrinking!',
      'Space is running out! Who can hold on?',
    ],
    battle_ring_join: [
      '{nickname} entered the ring as {character}! Good luck!',
      '{nickname} has arrived as {character}! Welcome!',
      '{nickname} is here for the brawl! Welcome to the ring!',
    ],
    battle_ring_viewers_welcome: [
      'Welcome, everyone! Step into the ring and show your strength!',
      'Look at the crowd arriving! The ring is yours, let\'s fight!',
    ],
    battle_ring_invite_friends: [
      'Call your friends to the live! The more people, the more fights!',
      'Share the live with your crew! There\'s still room in the ring!',
    ],
    // Vários acontecimentos juntos viram uma fala só, sem nomes (o jogo agrupa antes de pedir)
    battle_ring_elimination_group: [
      'Look at how many are falling!',
      'What a rain of fighters out of the ring!',
      'A bunch fell all at once!',
      'What a mess! Several out at once!',
    ],
    battle_ring_join_group: [
      'Look at how many are arriving in the ring!',
      'A whole crew just arrived! Welcome!',
      'The ring is filling up! Welcome, fighters!',
    ],
  },
  de: {
    battle_ring_round_start: [
      'Achtung, Kämpfer! Gleich startet die nächste Runde. Macht euch bereit!',
      'Tief durchatmen! Der Ring ist bereit für den nächsten Kampf.',
      'Meine Damen und Herren, gleich geht die nächste Runde los! Wer holt sich heute den Ruhm?',
    ],
    battle_ring_fight: [
      'Kämpft! Möge der Stärkere gewinnen!',
      'Es geht los! Zeigt, was ihr draufhabt!',
      'Los! Der Ring gehört euch!',
    ],
    battle_ring_elimination: [
      '{killer} schubst {victim} aus dem Ring! Was für ein Stoß!',
      '{victim} ist gefallen! {killer} kennt keine Gnade!',
      '{victim} fliegt aus dem Ring!',
      'Und tschüss, {victim}! Raus aus der Arena!',
      '{victim} ist raus! Autsch, das tat weh!',
    ],
    battle_ring_winner: [
      '{winner} ist der Champion dieser Runde! Was für ein Kampf!',
      'Applaus für {winner}! Ein verdienter Sieg!',
      'Der Sieg geht an {winner}! Stark gemacht!',
    ],
    battle_ring_draw: [
      'Unentschieden! Keiner steht mehr. Was für eine verrückte Runde!',
      'Alle sind gefallen! Da hab ich Gänsehaut bekommen!',
    ],
    battle_ring_shrink_warning: [
      'Vorsicht! Der Ring wird kleiner!',
      'Der Platz wird knapp! Wer hält durch?',
    ],
    battle_ring_join: [
      '{nickname} steigt als {character} in den Ring! Viel Glück!',
      '{nickname} ist als {character} da! Willkommen!',
      '{nickname} ist bereit für die Keilerei! Willkommen im Ring!',
    ],
    battle_ring_viewers_welcome: [
      'Willkommen, ihr alle! Rein in den Ring und zeigt eure Stärke!',
      'Schaut mal, wie viele Leute kommen! Der Ring gehört euch, lasst uns kämpfen!',
    ],
    battle_ring_invite_friends: [
      'Holt eure Freunde ins Live! Je mehr Leute, desto mehr Kämpfe!',
      'Teilt das Live mit eurer Crew! Im Ring ist noch Platz!',
    ],
    battle_ring_elimination_group: [
      'Schaut mal, wie viele da fallen!',
      'Da regnet es Kämpfer aus dem Ring!',
      'Gleich ein ganzer Haufen auf einmal raus!',
      'Was für ein Chaos! Mehrere auf einmal raus!',
    ],
    battle_ring_join_group: [
      'Schaut mal, wie viele in den Ring kommen!',
      'Eine ganze Crew ist gerade angekommen! Willkommen!',
      'Der Ring füllt sich! Willkommen, Kämpfer!',
    ],
  },
};

// Falas sem nome, para quando o nick não dá para falar (só símbolos, impronunciável, palavrão...)
export const GENERIC_LINES_POR_LINGUA = {
  en: {
    battle_ring_elimination: ['Another one down!', 'There goes another!', 'What a push!', 'Out of the ring!'],
    battle_ring_winner: ['We have a champion! What a fight!', 'And the winner is decided! Applause!'],
    battle_ring_join: ['Another fighter has arrived! Welcome!', 'One more in the ring! Good luck!'],
  },
  de: {
    battle_ring_elimination: ['Wieder einer weniger!', 'Und der Nächste fliegt!', 'Was für ein Stoß!', 'Raus aus dem Ring!'],
    battle_ring_winner: ['Wir haben einen Champion! Was für ein Kampf!', 'Der Sieger steht fest! Applaus!'],
    battle_ring_join: ['Ein neuer Kämpfer ist da! Willkommen!', 'Noch einer im Ring! Viel Glück!'],
  },
};

// Regra de idioma do prompt do narrador (o resto do prompt fica em inglês; a resposta sai no idioma pedido)
export const REGRA_IDIOMA = {
  en: '- Always speak in English, in a natural, spoken way. Requests may come in another language, but your answer is always in English.',
  de: '- Always answer in German (Deutsch), in natural spoken German, like a German TikTok streamer or arena announcer: informal "du"/"ihr", short and punchy, correct grammar, umlauts and ß (ä, ö, ü, ß). The requests below are written in English, but your answer is ALWAYS in German. Never answer in English.',
};

// Trechos que entram dentro dos pedidos ao LLM
export const TRECHOS_PROMPT = {
  en: { toda_galera: 'and the whole crowd' },
  de: { toda_galera: 'und die ganze Crew' },
};

// Instrução de voz do plano B (OpenAI TTS)
export const INSTRUCAO_VOZ = {
  en: 'Arena announcer voice: mature, deep and upbeat.',
  de: 'Arena announcer voice: mature, deep and upbeat. Speak German with a natural German accent.',
};
