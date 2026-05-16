// ============================================================
//  WATERMELON DOG BALANCE — CONFIGURAÇÕES DO JOGO
//  Edite aqui para ajustar dificuldade, títulos, visual etc.
// ============================================================

const CONFIG = {

  // ── FÍSICA & DIFICULDADE ─────────────────────────────────
  physics: {
    // Quão rápido o cachorro se move pela prancha (0.001=lento, 0.01=rápido)
    dogSpeed: 0.005,

    // Amortecimento da prancha. Mais perto de 1 = menos amortecimento (mais difícil)
    damping: 0.976,

    // "Peso" virtual do cachorro gerando torque (aumentar = mais responsivo ao movimento)
    dogMass: 0.00019,

    // Ângulo máximo tolerado em graus antes do game over (menor = mais difícil)
    maxAngleDeg: 38,

    // Intensidade da força perturbadora aleatória (vento/ondas)
    basePerturb: 0.00085,

    // A cada quantos segundos a perturbação aumenta um nível de dificuldade
    difficultyRampSeconds: 28,

    // Intervalo entre cada rajada de perturbação (segundos). Menor = mais caótico
    perturbInterval: 0.14,
  },

  // ── PRANCHA ───────────────────────────────────────────────
  board: {
    width: 280,
    height: 18,
  },

  // ── BARRIL ───────────────────────────────────────────────
  barrel: {
    width: 70,
    height: 78,
  },

  // ── IMAGEM DO PERSONAGEM ──────────────────────────────────
  // Troque o caminho para usar outra imagem (relativo ao index.html)
  dogImageSrc: 'assets/dog.png',

  // Tamanho em pixels que o personagem é desenhado na tela
  dogDrawWidth:  76,
  dogDrawHeight: 114,

  // ── TÍTULOS POR TEMPO DE SOBREVIVÊNCIA ───────────────────
  // Lista em ordem CRESCENTE de tempo (segundos).
  // O título exibido é sempre o maior threshold atingido.
  titles: [
    { minSeconds:  0, title: '🍉 Novato na Melancia',     color: '#aaffaa' },
    { minSeconds: 15, title: '🌊 Surfista de Barril',      color: '#88ddff' },
    { minSeconds: 30, title: '⚖️  Equilibrista em Treino', color: '#ffdd88' },
    { minSeconds: 50, title: '🐾 Cão Acrobata',            color: '#ffaa55' },
    { minSeconds: 75, title: '🏆 Mestre do Equilíbrio',    color: '#ffdd00' },
    { minSeconds:120, title: '👑 Lenda da Prancha',        color: '#ff88ff' },
  ],

  // ── CORES / VISUAL ────────────────────────────────────────
  colors: {
    sky: ['#080f30', '#142865', '#1a5080'],     // gradiente do céu (3 stops)
    water: ['#1a6595', '#0d4060', '#040c18'],   // gradiente da água (3 stops)
    boardTop: '#d49055',
    boardMid: '#b87035',
    boardBot: '#7a4015',
    barrelLight: '#a05520',
    barrelDark:  '#4a2200',
  },
};
