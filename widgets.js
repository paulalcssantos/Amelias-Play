/**
 * ==========================================================================
 * AMELIAS PLAY | FÁBRICA DE LABORATÓRIOS, VISUAIS ESTÁTICOS E DESAFIOS
 * Identidade: Amelias em Tech (por Paula Luiza)
 * Regra: Português correto e acentuado. Apenas Amelia/Amelias sem acento.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// ESTADO GLOBAL DOS MINI-LABORATÓRIOS E DESAFIOS
// --------------------------------------------------------------------------
const widgetState = {
  binaryBits: {},
  binaryValues: [8, 4, 2, 1],
  binaryTarget: null,

  promptChipsData: [],
  selectedPromptIndices: [],

  algoStepsData: [],
  algoQueue: [],
  robotMaze: { queue: [], row: 4, col: 0 },

  uiFixedBugs: new Set(),
  uiBugsData: [],

  feedScores: {},
  feedTopics: [],
  feedCardIdx: 0,
  feedCards: [],

  phishingFlagsFound: new Set(),
  phishingTotalFlags: 0,

  gateA: false,
  gateB: false,
  gateMode: 'AND',
  gateConfig: {},

  webLayers: { html: true, css: false, js: false },
  webClicks: 0,

  aiConfig: null,
  aiTargetMode: 'find_fake',

  iconItems: [],
  iconMatched: new Set(),
  iconSelectedIdx: null,

  varValue: 0,
  varConfig: {},
  arrayItems: [],
  arrayOptions: [],

  reuseState: { app1: 'mesma', app2: 'mesma', app3: 'mesma' },
  codeBugLines: [],

  // Estado exclusivo do Desafio Avaliado (Etapa 2)
  challenge: {
    type: '',
    config: {},
    selectedIndex: null,
    binaryBits: {},
    promptIndices: [],
    algoQueue: [],
    phishingFound: new Set(),
    uiFixed: new Set(),
    iconMatched: new Set(),
    iconSelected: null,
    gateA: false,
    gateB: false,
    varValue: 0,
    arrayItems: [],
    passwordScore: 0,
    cipherShift: 1
  },

  currentConfig: {}
};

function safeSound(type) {
  if (typeof playSound === 'function') {
    try { playSound(type); } catch (e) {}
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// --------------------------------------------------------------------------
// 1. ROTEADOR PRINCIPAL DE WIDGETS DA PÍLULA DE SABER (ETAPA 1)
// --------------------------------------------------------------------------
function getInteractivePillWidget(levelOrId) {
  const isObj = typeof levelOrId === 'object' && levelOrId !== null;
  const widgetType = isObj ? (levelOrId.concept?.widget || '') : '';
  const config = isObj ? (levelOrId.concept?.widgetConfig || {}) : {};
  widgetState.currentConfig = config;

  switch (widgetType) {
    case 'color_wheel':         return renderColorWheelWidget(config);
    case 'contrast_lab':        return renderContrastLabWidget(config);
    case 'typography_lab':      return renderTypographyLabWidget(config);
    case 'icon_matcher':        return renderIconMatcherWidget(config);
    case 'spacing_slider':      return renderSpacingSliderWidget(config);
    case 'button_sandbox':      return renderButtonSandboxWidget(config);
    case 'ui_bug_hunter':       return renderUiBugHunterWidget(config);
    case 'wireframe_toggle':    return renderWireframeToggleWidget(config);
    case 'responsive_lab':      return renderResponsiveLabWidget(config);
    case 'prompt_lab':          return renderPromptLabWidget(config);
    case 'ai_detector':         return renderAiDetectorWidget(config);
    case 'feed_algorithm_sim':  return renderFeedAlgorithmWidget(config);
    case 'chart_lab':           return renderChartLabWidget(config);
    case 'stats_outlier_lab':   return renderStatsOutlierWidget(config);
    case 'password_sim':        return renderPasswordStrengthWidget(config);
    case 'phishing_inspector':  return renderPhishingInspectorWidget(config);
    case 'cipher_lab':          return renderCipherLabWidget(config);
    case 'binary_bulbs':        return renderBinaryBulbsWidget(config);
    case 'ascii_lab':           return renderAsciiLabWidget(config);
    case 'algo_sequencer':      return renderAlgorithmSequencerWidget(config);
    case 'robot_maze':          return renderRobotMazeWidget(config, false);
    case 'logic_gates':         return renderLogicGatesWidget(config);
    case 'variable_box_lab':    return renderVariableBoxWidget(config);
    case 'array_lab':           return renderArrayLabWidget(config);
    case 'web_trio_lab':        return renderWebTrioWidget(config);
    case 'code_bug_hunter':     return renderCodeBugHunterWidget(config);
    default:                    return '';
  }
}

// --------------------------------------------------------------------------
// 2. VISUAIS ESTÁTICOS DO CADERNO DE BOLSO (NÃO-INTERATIVOS)
// --------------------------------------------------------------------------
function renderFlowchartShape(text, compact = false) {
  const raw = String(text || '');
  const match = raw.match(/^\s*(Oval|Retângulo|Retangulo|Losango)\s*:\s*(.*)$/i);
  if (!match) return `<span>${escapeHtml(raw)}</span>`;
  const type = match[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const label = escapeHtml(match[2]);
  const base = 'display:flex;align-items:center;justify-content:center;min-height:42px;padding:6px 12px;background:#eee6db;border:2px solid #4c4e80;color:#4c4e80;font-size:10px;font-weight:800;text-align:center;line-height:1.15;';
  if (type === 'oval') return `<span style="${base}border-radius:999px;min-width:104px;">${label}</span>`;
  if (type === 'losango') return `<span style="${base}width:112px;height:64px;min-height:64px;padding:10px 18px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);border:0;background:#4c4e80;position:relative;"><span style="background:#eee6db;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);position:absolute;inset:2px;display:flex;align-items:center;justify-content:center;padding:8px 17px;">${label}</span></span>`;
  return `<span style="${base}border-radius:7px;min-width:104px;">${label}</span>`;
}

function renderStaticConceptVisual(lvl) {
  const widgetType = lvl?.concept?.widget || '';
  const cfg = lvl?.concept?.widgetConfig || {};

  switch (widgetType) {
    case 'color_wheel':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-palette text-[#e1345e] mr-1"></i> Harmonia das Cores
          </p>
          <svg viewBox="0 0 220 110" class="w-full max-w-[240px] mx-auto">
            <circle cx="55" cy="55" r="42" fill="#4c4e80" stroke="#fbd45c" stroke-width="4"/>
            <path d="M55 13 A42 42 0 0 1 97 55 L55 55 Z" fill="#e1345e"/>
            <path d="M55 97 A42 42 0 0 1 13 55 L55 55 Z" fill="#fbd45c"/>
            <circle cx="55" cy="55" r="14" fill="#ffffff"/>
            <rect x="115" y="18" width="95" height="22" rx="8" fill="#4c4e80"/>
            <text x="162" y="33" font-size="9" font-family="Montserrat, sans-serif" font-weight="700" fill="#fbd45c" text-anchor="middle">Roxo + Amarelo</text>
            <rect x="115" y="46" width="95" height="22" rx="8" fill="#e1345e"/>
            <text x="162" y="61" font-size="9" font-family="Montserrat, sans-serif" font-weight="700" fill="#ffffff" text-anchor="middle">Rosa Destaque</text>
            <rect x="115" y="74" width="95" height="22" rx="8" fill="#262324"/>
            <text x="162" y="89" font-size="9" font-family="Montserrat, sans-serif" font-weight="700" fill="#eee6db" text-anchor="middle">Texto Nítido</text>
          </svg>
        </div>`;

    case 'contrast_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-circle-half-stroke text-[#e1345e] mr-1"></i> Guia Rápido de Contraste
          </p>
          <div class="grid grid-cols-2 gap-2 text-[10px] font-heading font-bold">
            <div class="p-2.5 rounded-xl bg-[#4c4e80] text-[#fbd45c] border-2 border-emerald-500">✓ Alto Contraste</div>
            <div class="p-2.5 rounded-xl bg-white text-[#fadaa3] border-2 border-red-400">✗ Baixo Contraste</div>
          </div>
        </div>`;

    case 'typography_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-font text-[#e1345e] mr-1"></i> Famílias Tipográficas
          </p>
          <div class="space-y-1.5 text-left text-xs">
            <div class="p-2 rounded-lg bg-white border"><strong style="font-family:'Montserrat',sans-serif;">Sem Serifa:</strong> ideal para telas e botões.</div>
            <div class="p-2 rounded-lg bg-white border"><strong style="font-family:Georgia,serif;">Com Serifa:</strong> clássica para textos impressos.</div>
            <div class="p-2 rounded-lg bg-white border"><strong style="font-family:'Fira Code',monospace;">Monoespaçada:</strong> usada em programação.</div>
          </div>
        </div>`;

    case 'icon_matcher':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-icons text-[#e1345e] mr-1"></i> Dicionário de Ícones
          </p>
          <div class="grid grid-cols-4 gap-2 text-[#4c4e80] text-xs font-bold">
            <div class="p-2 bg-white rounded-xl border"><i class="fa-solid fa-magnifying-glass block text-base mb-1"></i>Buscar</div>
            <div class="p-2 bg-white rounded-xl border"><i class="fa-solid fa-gear block text-base mb-1"></i>Ajustes</div>
            <div class="p-2 bg-white rounded-xl border"><i class="fa-solid fa-house block text-base mb-1"></i>Início</div>
            <div class="p-2 bg-white rounded-xl border"><i class="fa-solid fa-bell block text-base mb-1"></i>Alertas</div>
          </div>
        </div>`;

    case 'spacing_slider':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-arrows-left-right-to-line text-[#e1345e] mr-1"></i> Antes vs. Depois do Respiro
          </p>
          <div class="grid grid-cols-2 gap-2 text-[10px]">
            <div class="bg-white border-2 border-red-300 text-left p-0">✗ Sem respiro (0px) aperta tudo.</div>
            <div class="bg-white border-2 border-emerald-400 rounded-xl text-left p-3">✓ Com padding (16px) respira!</div>
          </div>
        </div>`;

    case 'wireframe_toggle':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-pen-ruler text-[#e1345e] mr-1"></i> Do Esqueleto à UI Final
          </p>
          <div class="grid grid-cols-2 gap-2 items-center">
            <div class="p-2 rounded-xl border-2 border-dashed border-gray-400 bg-gray-100 text-[9px] font-mono space-y-1">
              <div class="h-4 bg-gray-300 rounded">[TÍTULO]</div>
              <div class="h-4 bg-gray-400 rounded text-white">[BOTÃO]</div>
            </div>
            <div class="p-2 rounded-xl border-2 border-[#4c4e80] bg-[#eee6db] text-[9px] font-heading space-y-1">
              <div class="h-4 bg-[#4c4e80] text-[#fbd45c] rounded flex items-center justify-center">Amelias</div>
              <div class="h-4 bg-[#e1345e] text-white rounded-full flex items-center justify-center">Jogar</div>
            </div>
          </div>
        </div>`;

    case 'responsive_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-display text-[#e1345e] mr-1"></i> Adaptação Multi-Tela
          </p>
          <div class="flex justify-around items-end text-[9px] font-heading font-bold text-[#4c4e80]">
            <div class="p-1.5 border-2 border-[#4c4e80] rounded-lg bg-white w-12">1 Col<br>Celular</div>
            <div class="p-1.5 border-2 border-[#4c4e80] rounded-lg bg-white w-16">2 Cols<br>Tablet</div>
            <div class="p-1.5 border-2 border-[#4c4e80] rounded-lg bg-white w-24">3 Cols<br>Notebook</div>
          </div>
        </div>`;

    case 'button_sandbox':
    case 'ui_bug_hunter':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-hand-pointer text-[#e1345e] mr-1"></i> Padrão de Interface Saudável
          </p>
          <div class="py-2.5 px-4 rounded-xl bg-[#e1345e] text-white font-heading font-bold text-xs inline-block shadow">
            Verbo Claro + Zona do Polegar (44px+)
          </div>
        </div>`;

    case 'prompt_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-terminal text-[#e1345e] mr-1"></i> Fórmula do Prompt de Ouro
          </p>
          <div class="flex flex-wrap justify-center gap-1 text-[10px] font-heading font-bold">
            <span class="px-2 py-1 rounded-lg bg-[#4c4e80] text-[#fbd45c]">1. Papel</span>
            <span class="px-1 py-1">+</span>
            <span class="px-2 py-1 rounded-lg bg-[#e1345e] text-white">2. Tarefa</span>
            <span class="px-1 py-1">+</span>
            <span class="px-2 py-1 rounded-lg bg-[#fbd45c] text-[#262324]">3. Estilo</span>
            <span class="px-1 py-1">+</span>
            <span class="px-2 py-1 rounded-lg bg-white border border-[#4c4e80] text-[#4c4e80]">4. Limites</span>
          </div>
        </div>`;

    case 'ai_detector':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-brain text-[#e1345e] mr-1"></i> Pensamento Crítico em IA
          </p>
          <div class="flex items-center justify-center gap-2 text-[10px] font-bold">
            <div class="p-2 rounded-xl bg-white border"><i class="fa-solid fa-robot text-[#4c4e80] mr-1"></i>IA Gera</div>
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            <div class="p-2 rounded-xl bg-[#4c4e80] text-[#fbd45c]"><i class="fa-solid fa-user-check mr-1"></i>Você Confere!</div>
          </div>
        </div>`;

    case 'feed_algorithm_sim':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-fire text-orange-500 mr-1"></i> Ciclo do Algoritmo
          </p>
          <div class="flex items-center justify-center gap-1.5 text-[9px] font-heading font-bold">
            <span class="p-2 rounded-lg bg-white border">Seu Tempo de Tela</span>
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            <span class="p-2 rounded-lg bg-white border">Perfil de Interesse</span>
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            <span class="p-2 rounded-lg bg-[#4c4e80] text-[#fbd45c]">Próximo Vídeo</span>
          </div>
        </div>`;

    case 'chart_lab':
      if (cfg.mode === 'women_tech') {
        return `
          <div class="static-visual-frame">
            <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
              <i class="fa-solid fa-chart-column text-[#e1345e] mr-1"></i> Mulheres na TI (Brasil)
            </p>
            <div class="flex items-end justify-around h-24 bg-white p-2 rounded-xl border">
              <div class="flex flex-col items-center"><span class="text-[9px] font-bold">20%</span><div class="w-8 bg-[#e1345e] rounded-t" style="height:40px"></div><span class="text-[8px]">TI Geral</span></div>
              <div class="flex flex-col items-center"><span class="text-[9px] font-bold">15%</span><div class="w-8 bg-[#4c4e80] rounded-t" style="height:30px"></div><span class="text-[8px]">Formadas</span></div>
              <div class="flex flex-col items-center"><span class="text-[9px] font-bold">8,4%</span><div class="w-8 bg-[#fbd45c] rounded-t" style="height:18px"></div><span class="text-[8px]">Em MG</span></div>
            </div>
          </div>`;
      }
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-chart-column text-[#e1345e] mr-1"></i> Regra de Ouro dos Gráficos
          </p>
          <p class="text-xs font-bold text-[#4c4e80] bg-white p-2.5 rounded-xl border">
            Sempre confira se o eixo vertical começa no <strong>0</strong> antes de acreditar na altura das barras!
          </p>
        </div>`;

    case 'stats_outlier_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-scale-balanced text-[#e1345e] mr-1"></i> Média vs. Mediana
          </p>
          <div class="text-[10px] bg-white p-2.5 rounded-xl border space-y-1">
            <p class="font-mono">[ 1.000, 1.000, <strong>1.000</strong>, 1.000, 100.000 ]</p>
            <p><span class="text-[#e1345e] font-bold">Média = 20.800</span> (distorcida) | <span class="text-emerald-700 font-bold">Mediana = 1.000</span> (real)</p>
          </div>
        </div>`;

    case 'password_sim':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-shield-halved text-[#e1345e] mr-1"></i> Receita da Senha Forte
          </p>
          <div class="p-2.5 rounded-xl bg-[#262324] text-[#fbd45c] font-mono font-bold text-xs">
            12+ dígitos + A/a + 0–9 + !@#
          </div>
        </div>`;

    case 'phishing_inspector':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#e1345e] uppercase mb-2">
            <i class="fa-solid fa-triangle-exclamation mr-1"></i> 3 Sinais de Alerta
          </p>
          <div class="grid grid-cols-3 gap-1.5 text-[9px] font-bold text-[#4c4e80]">
            <div class="p-2 rounded-lg bg-white border">1. Remetente suspeito</div>
            <div class="p-2 rounded-lg bg-white border">2. Urgência e medo</div>
            <div class="p-2 rounded-lg bg-white border">3. Link fora do oficial</div>
          </div>
        </div>`;

    case 'cipher_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-lock text-[#e1345e] mr-1"></i> Criptografia (Chave +3)
          </p>
          <div class="p-2.5 rounded-xl bg-[#262324] text-white font-mono text-xs">
            A <span class="text-[#fbd45c]">→ +3 →</span> D &nbsp;|&nbsp; O I <span class="text-[#fbd45c]">→ +3 →</span> R L
          </div>
        </div>`;

    case 'binary_bulbs':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-bolt text-[#e1345e] mr-1"></i> Tabela Base 2 (Exemplo = 5)
          </p>
          <div class="grid grid-cols-4 gap-1.5 font-mono text-xs max-w-[220px] mx-auto">
            <div class="p-1.5 rounded bg-gray-200">0<span class="block text-[8px]">+8</span></div>
            <div class="p-1.5 rounded bg-[#fbd45c] font-bold">1<span class="block text-[8px]">+4</span></div>
            <div class="p-1.5 rounded bg-gray-200">0<span class="block text-[8px]">+2</span></div>
            <div class="p-1.5 rounded bg-[#fbd45c] font-bold">1<span class="block text-[8px]">+1</span></div>
          </div>
        </div>`;

    case 'ascii_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-table text-[#e1345e] mr-1"></i> Exemplos da Tabela ASCII
          </p>
          <div class="p-2 rounded-xl bg-[#262324] text-white font-mono text-[11px] space-y-0.5">
            <div>'A' = 65 = <span class="text-[#fbd45c]">01000001</span></div>
            <div>'C' = 67 = <span class="text-[#fbd45c]">01000011</span></div>
          </div>
        </div>`;

    case 'algo_sequencer':
      if (cfg.flowchart) return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2"><i class="fa-solid fa-diagram-project text-[#e1345e] mr-1"></i> Formas de um fluxograma</p>
          <div class="flex flex-wrap items-center justify-center gap-2">
            ${renderFlowchartShape('Oval: INÍCIO')}
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            ${renderFlowchartShape('Retângulo: Ação')}
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            ${renderFlowchartShape('Losango: Decisão?')}
            <i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            ${renderFlowchartShape('Oval: FIM')}
          </div>
          <p class="text-[9px] text-gray-500 mt-2">Oval: início/fim · Retângulo: ação · Losango: decisão</p>
        </div>`;
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2"><i class="fa-solid fa-list-ol text-[#e1345e] mr-1"></i> Ordem Lógica Sequencial</p>
          <div class="flex items-center justify-center gap-1.5 text-[10px] font-heading font-bold">
            <span class="px-2.5 py-1 rounded-full bg-[#4c4e80] text-white">Início</span><i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            <span class="px-2.5 py-1 rounded-lg bg-white border">1º → 2º → 3º</span><i class="fa-solid fa-arrow-right text-[#e1345e]"></i>
            <span class="px-2.5 py-1 rounded-full bg-[#fbd45c] text-[#262324]">Fim</span>
          </div>
        </div>`;

    case 'logic_gates':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-code-branch text-[#e1345e] mr-1"></i> Tabela da Verdade
          </p>
          <div class="grid grid-cols-2 gap-2 text-[10px] font-bold">
            <div class="p-2 bg-white rounded-xl border"><strong>E (AND):</strong> Todas precisam ser Verdadeiras.</div>
            <div class="p-2 bg-white rounded-xl border"><strong>OU (OR):</strong> Basta uma ser Verdadeira.</div>
          </div>
        </div>`;

    case 'variable_box_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-box-open text-[#e1345e] mr-1"></i> Anatomia da Variável
          </p>
          <div class="inline-block px-5 py-2 rounded-2xl bg-[#4c4e80] border-2 border-[#fbd45c] text-white font-mono text-xs">
            <span class="text-[9px] text-[#fbd45c] block">etiqueta: pontos</span>
            <strong>valor = 10</strong>
          </div>
        </div>`;

    case 'array_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-layer-group text-[#e1345e] mr-1"></i> Índices de uma Lista (Array)
          </p>
          <div class="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
            <div class="p-1.5 bg-white rounded border"><span class="text-[#e1345e] block">[0]</span>1º item</div>
            <div class="p-1.5 bg-white rounded border"><span class="text-[#e1345e] block">[1]</span>2º item</div>
            <div class="p-1.5 bg-white rounded border"><span class="text-[#e1345e] block">[2]</span>3º item</div>
          </div>
        </div>`;

    case 'web_trio_lab':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-code text-[#e1345e] mr-1"></i> Trio da Web
          </p>
          <div class="grid grid-cols-3 gap-1.5 text-[10px] font-heading font-bold">
            <div class="p-2 rounded-xl bg-white border">HTML<span class="block text-[8px] font-normal text-gray-500">Esqueleto</span></div>
            <div class="p-2 rounded-xl bg-[#e1345e] text-white">CSS<span class="block text-[8px] font-normal opacity-90">Estilo</span></div>
            <div class="p-2 rounded-xl bg-[#fbd45c] text-[#262324]">JS<span class="block text-[8px] font-normal">Ação</span></div>
          </div>
        </div>`;

    case 'code_bug_hunter':
      return `
        <div class="static-visual-frame">
          <p class="text-[10px] font-heading font-black text-[#4c4e80] uppercase mb-2">
            <i class="fa-solid fa-bug-slash text-[#e1345e] mr-1"></i> Comparação vs. Atribuição
          </p>
          <div class="p-2 rounded-xl bg-[#262324] text-white font-mono text-[11px]">
            <span class="text-[#fbd45c]">=</span> guarda valor &nbsp;|&nbsp; <span class="text-emerald-400">==</span> compara valores
          </div>
        </div>`;

    default:
      return '';
  }
}

// --------------------------------------------------------------------------
// 3. CÍRCULO CROMÁTICO INTERATIVO
// --------------------------------------------------------------------------
function renderColorWheelWidget(config = {}) {
  const title = config.title || 'CÍRCULO CROMÁTICO';
  const subtitle = config.subtitle || 'Toque em uma fatia para descobrir sua cor complementar (oposta):';
  const mode = config.mode || 'complementary';

  const slices = config.slices || (mode === 'psychology' ? [
    { bg: '#4c4e80', fg: '#fbd45c', name: 'Roxo Tech', meaning: 'Confiança, sabedoria e inovação digital.' },
    { bg: '#3b82f6', fg: '#ffffff', name: 'Azul Calmo', meaning: 'Segurança e estabilidade (bancos e apps).' },
    { bg: '#10b981', fg: '#ffffff', name: 'Verde Vida', meaning: 'Saúde, crescimento e confirmação (OK).' },
    { bg: '#fbd45c', fg: '#262324', name: 'Amarelo Sol', meaning: 'Criatividade, otimismo e destaque rápido.' },
    { bg: '#f97316', fg: '#ffffff', name: 'Laranja Energia', meaning: 'Entusiasmo, juventude e ação.' },
    { bg: '#e1345e', fg: '#ffffff', name: 'Rosa Destaque', meaning: 'Paixão, urgência e foco no clique.' }
  ] : mode === 'system' ? [
    { bg: '#4c4e80', fg: '#fbd45c', name: 'Primária (#4c4e80)', meaning: 'Identidade da marca: cabeçalhos e destaques.' },
    { bg: '#e1345e', fg: '#ffffff', name: 'Ação (#e1345e)', meaning: 'Botões principais e chamadas para clique.' },
    { bg: '#10b981', fg: '#ffffff', name: 'Sucesso (#10b981)', meaning: 'Acertos, confirmações e progresso concluído.' },
    { bg: '#fbd45c', fg: '#262324', name: 'Realce (#fbd45c)', meaning: 'Estrelas, conquistas e chefes de fase.' },
    { bg: '#eee6db', fg: '#262324', name: 'Fundo (#eee6db)', meaning: 'Respiro confortável para longas leituras.' },
    { bg: '#262324', fg: '#eee6db', name: 'Texto (#262324)', meaning: 'Leitura nítida com contraste alto.' }
  ] : [
    { bg: '#4c4e80', fg: '#fbd45c', name: 'Roxo + Amarelo', meaning: 'Opostas perfeitas — identidade oficial do Amelias!' },
    { bg: '#3b82f6', fg: '#f97316', name: 'Azul + Laranja', meaning: 'Opostas clássicas muito usadas em cinema e jogos.' },
    { bg: '#10b981', fg: '#e1345e', name: 'Verde + Rosa', meaning: 'Alto contraste vibrante e cheio de personalidade.' },
    { bg: '#fbd45c', fg: '#4c4e80', name: 'Amarelo + Roxo', meaning: 'Energia solar com base elegante e séria.' },
    { bg: '#f97316', fg: '#3b82f6', name: 'Laranja + Azul', meaning: 'Ação e confiança em equilíbrio visual.' },
    { bg: '#e1345e', fg: '#10b981', name: 'Rosa + Verde', meaning: 'Ótimo para destacar alertas vs. confirmações.' }
  ]);

  widgetState.currentConfig.wheelSlices = slices;
  const arcs = [
    'M100 100 L100 15 A85 85 0 0 1 173 57 Z',
    'M100 100 L173 57 A85 85 0 0 1 173 143 Z',
    'M100 100 L173 143 A85 85 0 0 1 100 185 Z',
    'M100 100 L100 185 A85 85 0 0 1 27 143 Z',
    'M100 100 L27 143 A85 85 0 0 1 27 57 Z',
    'M100 100 L27 57 A85 85 0 0 1 100 15 Z'
  ];

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#e1345e] uppercase tracking-wider">
          <i class="fa-solid fa-palette mr-1"></i> ${escapeHtml(title)}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">INTERATIVO</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(subtitle)}</p>
      <svg class="color-wheel-svg" viewBox="0 0 200 200">
        ${slices.slice(0, 6).map((s, i) => `
          <path class="wheel-slice" d="${arcs[i]}" fill="${s.bg}" onclick="selectWheelSliceIdx(${i})"/>
        `).join('')}
        <circle cx="100" cy="100" r="28" fill="#ffffff" stroke="#eee6db" stroke-width="4"/>
        <circle cx="100" cy="100" r="10" fill="#4c4e80"/>
        <circle cx="100" cy="100" r="4.5" fill="#fbd45c"/>
      </svg>
      <div id="wheel-mockup" class="p-3 rounded-2xl border-2 transition-all text-left" style="background-color:${slices[0].bg}; border-color:${slices[0].fg}; color:${slices[0].fg};">
        <span id="wheel-title-label" class="font-heading font-black text-xs block">${escapeHtml(slices[0].name)}</span>
        <span id="wheel-meaning-label" class="text-[10px] opacity-95 block mt-0.5">${escapeHtml(slices[0].meaning)}</span>
      </div>
    </div>
  `;
}

function selectWheelSliceIdx(idx) {
  const s = widgetState.currentConfig.wheelSlices?.[idx];
  const mockup = document.getElementById('wheel-mockup');
  const titleEl = document.getElementById('wheel-title-label');
  const meaningEl = document.getElementById('wheel-meaning-label');
  if (!s || !mockup || !titleEl || !meaningEl) return;

  mockup.style.backgroundColor = s.bg;
  mockup.style.borderColor = s.fg;
  mockup.style.color = s.fg;
  titleEl.textContent = s.name;
  meaningEl.textContent = s.meaning;
  safeSound('correct');
}

// --------------------------------------------------------------------------
// 4. CONTRASTE, ACESSIBILIDADE & MODO ESCURO
// --------------------------------------------------------------------------
function renderContrastLabWidget(config = {}) {
  const mode = config.mode || 'contrast';
  const title = config.title || (mode === 'dark' ? 'TESTE MODO ESCURO' : mode === 'a11y' ? 'SIMULADOR DE ACESSIBILIDADE' : 'TESTE DE CONTRASTE');
  const sampleText = config.sampleText || 'Olá, Amelia! Esse texto dá pra ler bem?';

  const presets = config.presets || (mode === 'dark' ? [
    { bg: '#ffffff', fg: '#262324', label: 'Modo Claro', badge: 'DIURNO ✓', note: 'Ótimo para ler em ambientes iluminados.', good: true },
    { bg: '#181617', fg: '#eee6db', label: 'Modo Escuro', badge: 'OLED ✓', note: 'Poupa bateria OLED e descansa os olhos à noite.', good: true },
    { bg: '#000000', fg: '#3b82f6', label: 'Alto Brilho', badge: 'CUIDADO', note: 'Azul puro no preto vibra e cansa a vista rápido.', good: false },
    { bg: '#262324', fg: '#374151', label: 'Escuro Ruim', badge: 'RUIM ✗', note: 'Cinza escuro no preto fica quase invisível!', good: false }
  ] : mode === 'a11y' ? [
    { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo + Amarelo', badge: 'ACESSÍVEL', note: 'Diferença clara de brilho ajuda quem tem daltonismo!', good: true },
    { bg: '#10b981', fg: '#ef4444', label: 'Verde + Vermelho', badge: 'CONFLITO', note: 'Pessoas com daltonismo veem as duas cores parecidas!', good: false },
    { bg: '#262324', fg: '#ffffff', label: 'Preto + Branco', badge: 'MÁXIMO', note: 'Melhor contraste possível em qualquer condição.', good: true },
    { bg: '#fadaa3', fg: '#ffffff', label: 'Pastel + Branco', badge: 'BAIXO', note: 'Dificulta leitura para baixa visão.', good: false }
  ] : [
    { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo + Amarelo', badge: 'EXCELENTE ✓', note: 'Roxo escuro + Amarelo vibrante: contraste máximo!', good: true },
    { bg: '#ffffff', fg: '#fadaa3', label: 'Branco + Pastel', badge: 'RUIM ✗', note: 'Quase invisível! Pessoas com baixa visão não leem.', good: false },
    { bg: '#262324', fg: '#ffffff', label: 'Preto + Branco', badge: 'EXCELENTE ✓', note: 'Padrão clássico de altíssima legibilidade.', good: true },
    { bg: '#e1345e', fg: '#f87171', label: 'Rosa + Vermelho', badge: 'RUIM ✗', note: 'Tons parecidos se misturam e cansam a vista.', good: false }
  ]);

  widgetState.currentConfig.contrastPresets = presets;
  const first = presets[0];

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid ${mode === 'dark' ? 'fa-moon' : mode === 'a11y' ? 'fa-universal-access' : 'fa-circle-half-stroke'} mr-1"></i>
          ${escapeHtml(title)}
        </span>
        <span id="contrast-badge" class="text-[9px] font-heading font-black px-2 py-0.5 rounded-full ${first.good ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">
          ${escapeHtml(first.badge)}
        </span>
      </div>
      <div id="contrast-preview" class="p-4 rounded-2xl border-2 transition-all duration-300" style="background:${first.bg}; color:${first.fg}; border-color:${first.good ? '#10b981' : '#ef4444'};">
        <p class="font-heading font-black text-sm leading-snug">${escapeHtml(sampleText)}</p>
        <p id="contrast-note" class="text-[10px] mt-1.5 opacity-90">${escapeHtml(first.note)}</p>
      </div>
      <div class="grid grid-cols-2 gap-2">
        ${presets.map((p, i) => `
          <button type="button" onclick="applyContrastPresetIdx(${i})" class="code-chip text-[10px]">
            ${escapeHtml(p.label)}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function applyContrastPresetIdx(idx) {
  const p = widgetState.currentConfig.contrastPresets?.[idx];
  const preview = document.getElementById('contrast-preview');
  const badge = document.getElementById('contrast-badge');
  const note = document.getElementById('contrast-note');
  if (!p || !preview || !badge || !note) return;

  preview.style.backgroundColor = p.bg;
  preview.style.color = p.fg;
  preview.style.borderColor = p.good ? '#10b981' : '#ef4444';
  badge.textContent = p.badge;
  badge.className = p.good
    ? 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700'
    : 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-red-100 text-red-700';
  note.textContent = p.note;
  safeSound(p.good ? 'correct' : 'wrong');
}

// --------------------------------------------------------------------------
// 5. TIPOGRAFIA, ÍCONES, ESPAÇAMENTO, WIREFRAME, RESPONSIVO
// --------------------------------------------------------------------------
function renderTypographyLabWidget(config = {}) {
  const phrase = config.phrase || 'Amelias em Tech: o futuro é delas!';
  const fonts = [
    { name: 'Sem Serifa (Montserrat)', css: "'Montserrat', sans-serif", vibe: 'Moderna, jovem e super nítida no celular! ✓', good: true },
    { name: 'Com Serifa (Georgia)', css: 'Georgia, serif', vibe: 'Clássica e formal — lembra livros impressos.', good: true },
    { name: 'Código (Fira Code)', css: "'Fira Code', monospace", vibe: 'Estilo terminal e programação.', good: true },
    { name: 'Decorativa Difícil', css: "'Brush Script MT', cursive", vibe: 'Cheia de curvas: cansa a vista em telas pequenas! ✗', good: false }
  ];
  widgetState.currentConfig.typoFonts = fonts;

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#e1345e] uppercase tracking-wider">
          <i class="fa-solid fa-font mr-1"></i> LABORATÓRIO DE FONTES
        </span>
        <span class="text-[10px] text-gray-400 font-bold">AO VIVO</span>
      </div>
      <div class="p-4 rounded-2xl bg-white border-2 border-[#4c4e80] space-y-1">
        <p id="typo-preview" class="text-lg font-bold text-[#4c4e80]" style="font-family:'Montserrat', sans-serif;">${escapeHtml(phrase)}</p>
        <p id="typo-vibe" class="text-[10px] font-bold text-emerald-700">Moderna, jovem e super nítida no celular! ✓</p>
      </div>
      <div class="grid grid-cols-2 gap-2">
        ${fonts.map((f, i) => `
          <button type="button" onclick="applyTypoFont(${i})" class="code-chip text-[10px]">${escapeHtml(f.name.split(' (')[0])}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function applyTypoFont(idx) {
  const f = widgetState.currentConfig.typoFonts?.[idx];
  const prev = document.getElementById('typo-preview');
  const vibe = document.getElementById('typo-vibe');
  if (!f || !prev || !vibe) return;
  prev.style.fontFamily = f.css;
  vibe.textContent = f.vibe;
  vibe.className = f.good ? 'text-[10px] font-bold text-emerald-700' : 'text-[10px] font-bold text-rose-700';
  safeSound(f.good ? 'correct' : 'wrong');
}

function renderIconMatcherWidget(config = {}) {
  const items = config.items || [
    { icon: 'fa-magnifying-glass', label: 'Buscar / Pesquisar' },
    { icon: 'fa-gear', label: 'Configurações' },
    { icon: 'fa-house', label: 'Página Inicial' },
    { icon: 'fa-bell', label: 'Notificações' }
  ];
  widgetState.iconItems = items;
  widgetState.iconMatched = new Set();
  widgetState.iconSelectedIdx = null;
  const shuffledLabels = items.map((it, idx) => ({ idx, label: it.label })).sort(() => Math.random() - 0.5);

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-icons mr-1"></i> ÍCONES UNIVERSAIS
        </span>
        <span id="icon-match-count" class="text-[10px] font-heading font-black text-[#e1345e]">0 / ${items.length}</span>
      </div>
      <p class="text-xs text-gray-600">Toque em um <strong>ícone</strong> e depois no seu <strong>significado</strong>:</p>
      <div class="grid grid-cols-4 gap-2">
        ${items.map((it, idx) => `
          <button type="button" id="im-icon-${idx}" onclick="pickIconSlot(${idx})" class="py-3 rounded-xl bg-white border-2 border-gray-200 text-lg text-[#4c4e80] hover:border-[#e1345e] transition-all">
            <i class="fa-solid ${it.icon}"></i>
          </button>
        `).join('')}
      </div>
      <div class="grid grid-cols-2 gap-2">
        ${shuffledLabels.map(o => `
          <button type="button" id="im-lbl-${o.idx}" onclick="pickIconLabel(${o.idx})" class="py-2 px-2 rounded-xl bg-gray-100 border-2 border-gray-200 text-[10px] font-bold text-gray-700 hover:border-[#4c4e80]">
            ${escapeHtml(o.label)}
          </button>
        `).join('')}
      </div>
      <p id="im-feedback" class="text-[10px] font-bold text-gray-500">Conecte todos os símbolos universais!</p>
    </div>
  `;
}

function pickIconSlot(idx) {
  if (widgetState.iconMatched.has(idx)) return;
  widgetState.iconSelectedIdx = idx;
  widgetState.iconItems.forEach((_, i) => {
    const el = document.getElementById(`im-icon-${i}`);
    if (el && !widgetState.iconMatched.has(i)) {
      el.className = i === idx
        ? 'py-3 rounded-xl bg-rose-50 border-2 border-[#e1345e] text-lg text-[#e1345e] scale-105 transition-all'
        : 'py-3 rounded-xl bg-white border-2 border-gray-200 text-lg text-[#4c4e80] transition-all';
    }
  });
}

function pickIconLabel(lblIdx) {
  const fb = document.getElementById('im-feedback');
  if (widgetState.iconSelectedIdx === null) {
    if (fb) fb.textContent = 'Primeiro toque em um ícone lá em cima!';
    return;
  }
  if (widgetState.iconMatched.has(lblIdx)) return;

  if (widgetState.iconSelectedIdx === lblIdx) {
    widgetState.iconMatched.add(lblIdx);
    const iBtn = document.getElementById(`im-icon-${lblIdx}`);
    const lBtn = document.getElementById(`im-lbl-${lblIdx}`);
    if (iBtn) iBtn.className = 'py-3 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-lg text-emerald-700';
    if (lBtn) lBtn.className = 'py-2 px-2 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-[10px] font-bold text-emerald-800';
    widgetState.iconSelectedIdx = null;
    safeSound('correct');

    const count = widgetState.iconMatched.size;
    const countEl = document.getElementById('icon-match-count');
    if (countEl) countEl.textContent = `${count} / ${widgetState.iconItems.length}`;
    if (fb) {
      fb.textContent = count === widgetState.iconItems.length ? '✓ Perfeito! Você lê ícones como uma designer!' : '✓ Acertou! Continue!';
      fb.className = 'text-[10px] font-bold text-emerald-700';
    }
  } else {
    safeSound('wrong');
    if (fb) {
      fb.textContent = '✗ Ops, esse não é o significado desse ícone. Tente outro!';
      fb.className = 'text-[10px] font-bold text-rose-700';
    }
  }
}

function renderSpacingSliderWidget() {
  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-arrows-left-right-to-line mr-1"></i> SLIDER DE RESPIRO
        </span>
        <span id="spacing-val" class="text-[10px] font-mono font-bold text-[#e1345e]">0px</span>
      </div>
      <p class="text-xs text-gray-600">Arraste para dar espaço em branco (padding) ao card:</p>
      <div class="bg-[#eee6db] rounded-2xl p-2 border border-gray-300">
        <div id="spacing-card" class="bg-white rounded-xl text-left border-2 border-[#4c4e80] transition-all" style="padding: 0px;">
          <h4 class="font-heading font-black text-xs text-[#4c4e80]">Amelias em Tech</h4>
          <p id="spacing-text" class="text-[11px] text-gray-600" style="margin-top:0px;">Sem respiro tudo fica apertado e difícil de ler!</p>
        </div>
      </div>
      <input type="range" min="0" max="24" value="0" oninput="updateSpacingDemo(this.value)" class="w-full accent-[#e1345e]">
      <p id="spacing-status" class="text-[10px] font-bold text-rose-700">Muito apertado (0px)! Aumente o respiro.</p>
    </div>
  `;
}

function updateSpacingDemo(val) {
  const px = parseInt(val, 10);
  const card = document.getElementById('spacing-card');
  const text = document.getElementById('spacing-text');
  const lbl = document.getElementById('spacing-val');
  const status = document.getElementById('spacing-status');
  if (!card || !lbl || !status) return;

  card.style.padding = `${px}px`;
  if (text) text.style.marginTop = `${Math.round(px / 3)}px`;
  lbl.textContent = `${px}px`;

  if (px < 6) {
    status.textContent = 'Muito apertado! Tudo colado nas bordas.';
    status.className = 'text-[10px] font-bold text-rose-700';
  } else if (px < 14) {
    status.textContent = 'Melhorando... dê só mais um pouquinho de ar!';
    status.className = 'text-[10px] font-bold text-amber-700';
  } else {
    status.textContent = '✓ Respiro elegante! Agora a leitura ficou leve e profissional!';
    status.className = 'text-[10px] font-bold text-emerald-700';
  }
}

function renderWireframeToggleWidget(config = {}) {
  const subtitle = config.subtitle || 'Alterne para ver como todo app começa no rascunho em preto e branco:';
  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-pen-ruler mr-1"></i> WIREFRAME → APP FINAL
        </span>
        <span id="wf-badge" class="text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">ESQUELETO</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(subtitle)}</p>
      <div id="wf-screen" class="max-w-[210px] mx-auto p-3 rounded-2xl border-2 border-dashed border-gray-400 bg-gray-50 space-y-2 transition-all duration-300">
        <div id="wf-banner" class="h-12 rounded-xl bg-gray-300 flex items-center justify-center text-[10px] font-mono text-gray-600">[BANNER]</div>
        <div class="flex gap-2">
          <div id="wf-box1" class="flex-1 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-[9px] font-mono text-gray-500">[CARD]</div>
          <div id="wf-box2" class="flex-1 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-[9px] font-mono text-gray-500">[CARD]</div>
        </div>
        <div id="wf-btn" class="h-8 rounded-lg bg-gray-400 flex items-center justify-center text-[10px] font-mono text-white">[BOTÃO]</div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="setWireframeMode(true)" class="code-chip text-[10px]"><i class="fa-solid fa-border-all mr-1"></i>Wireframe P&B</button>
        <button type="button" onclick="setWireframeMode(false)" class="code-chip text-[10px]"><i class="fa-solid fa-palette mr-1"></i>UI Final</button>
      </div>
    </div>
  `;
}

function setWireframeMode(isWireframe) {
  const screen = document.getElementById('wf-screen');
  const banner = document.getElementById('wf-banner');
  const b1 = document.getElementById('wf-box1');
  const b2 = document.getElementById('wf-box2');
  const btn = document.getElementById('wf-btn');
  const badge = document.getElementById('wf-badge');
  if (!screen) return;

  if (isWireframe) {
    screen.className = 'max-w-[210px] mx-auto p-3 rounded-2xl border-2 border-dashed border-gray-400 bg-gray-50 space-y-2 transition-all duration-300';
    banner.className = 'h-12 rounded-xl bg-gray-300 flex items-center justify-center text-[10px] font-mono text-gray-600';
    banner.textContent = '[BANNER]';
    b1.className = b2.className = 'flex-1 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-[9px] font-mono text-gray-500';
    b1.textContent = b2.textContent = '[CARD]';
    btn.className = 'h-8 rounded-lg bg-gray-400 flex items-center justify-center text-[10px] font-mono text-white';
    btn.textContent = '[BOTÃO]';
    badge.textContent = 'ESQUELETO';
    badge.className = 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-gray-200 text-gray-700';
  } else {
    screen.className = 'max-w-[210px] mx-auto p-3 rounded-2xl border-2 border-[#4c4e80] bg-[#eee6db] space-y-2 transition-all duration-300 shadow-md';
    banner.className = 'h-12 rounded-xl bg-[#4c4e80] flex items-center justify-center text-[10px] font-heading font-black text-[#fbd45c]';
    banner.textContent = 'Oi, Amelia!';
    b1.className = b2.className = 'flex-1 h-10 rounded-lg bg-white border border-purple-200 flex items-center justify-center text-[9px] font-heading font-bold text-[#4c4e80]';
    b1.textContent = 'Design'; b2.textContent = 'IA';
    btn.className = 'h-8 rounded-full bg-[#e1345e] flex items-center justify-center text-[10px] font-heading font-black text-white shadow';
    btn.textContent = 'COMEÇAR AGORA';
    badge.textContent = 'UI FINAL';
    badge.className = 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700';
  }
  safeSound('correct');
}

function renderResponsiveLabWidget() {
  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-display mr-1"></i> LAYOUT RESPONSIVO
        </span>
        <span id="resp-label" class="text-[9px] font-mono font-bold text-[#e1345e]">CELULAR</span>
      </div>
      <p class="text-xs text-gray-600">Veja os cards se reorganizarem sozinhos conforme o aparelho:</p>
      <div class="bg-[#eee6db] rounded-2xl p-3 flex justify-center">
        <div id="resp-frame" class="bg-white rounded-xl p-2 border-2 border-[#4c4e80] transition-all duration-300 grid grid-cols-1 gap-1.5" style="width: 140px;">
          <div class="bg-[#4c4e80] text-[#fbd45c] text-[9px] font-heading font-bold py-2 rounded-lg">Design</div>
          <div class="bg-[#e1345e] text-white text-[9px] font-heading font-bold py-2 rounded-lg">IA</div>
          <div class="bg-[#fbd45c] text-[#262324] text-[9px] font-heading font-bold py-2 rounded-lg">Código</div>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-1.5">
        <button type="button" onclick="setRespSize('mobile')" class="code-chip text-[9px]"><i class="fa-solid fa-mobile-screen mr-1"></i>Celular</button>
        <button type="button" onclick="setRespSize('tablet')" class="code-chip text-[9px]"><i class="fa-solid fa-tablet-screen-button mr-1"></i>Tablet</button>
        <button type="button" onclick="setRespSize('pc')" class="code-chip text-[9px]"><i class="fa-solid fa-laptop mr-1"></i>PC</button>
      </div>
    </div>
  `;
}

function setRespSize(mode) {
  const frame = document.getElementById('resp-frame');
  const lbl = document.getElementById('resp-label');
  if (!frame || !lbl) return;

  if (mode === 'mobile') {
    frame.style.width = '140px';
    frame.className = 'bg-white rounded-xl p-2 border-2 border-[#4c4e80] transition-all duration-300 grid grid-cols-1 gap-1.5';
    lbl.textContent = 'CELULAR (1 COL)';
  } else if (mode === 'tablet') {
    frame.style.width = '220px';
    frame.className = 'bg-white rounded-xl p-2 border-2 border-[#4c4e80] transition-all duration-300 grid grid-cols-2 gap-1.5';
    lbl.textContent = 'TABLET (2 COL)';
  } else {
    frame.style.width = '100%';
    frame.className = 'bg-white rounded-xl p-2 border-2 border-[#4c4e80] transition-all duration-300 grid grid-cols-3 gap-1.5';
    lbl.textContent = 'DESKTOP (3 COL)';
  }
  safeSound('correct');
}

// --------------------------------------------------------------------------
// 6. BOTÃO, MICRO-INTERAÇÃO, DARK PATTERN, EVENTO
// --------------------------------------------------------------------------
function renderButtonSandboxWidget(config = {}) {
  const mode = config.mode || 'normal';

  if (mode === 'dark_pattern') {
    return `
      <div class="lab-box text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-200 pb-2">
          <span class="text-[10px] font-heading font-black text-[#e1345e] uppercase tracking-wider">
            <i class="fa-solid fa-mask mr-1"></i> DETECTE O DARK PATTERN
          </span>
          <span class="text-[10px] text-gray-400 font-bold">ÉTICA UI</span>
        </div>
        <p class="text-xs text-gray-600">Compare como um app manipulador esconde o botão de cancelar:</p>
        <div class="p-3 rounded-2xl bg-white border-2 border-gray-200 space-y-2">
          <p class="text-xs font-bold text-gray-800">Quer pagar R$ 49,90 por mês?</p>
          <button type="button" onclick="triggerDarkPatternMsg(false)" class="w-full py-3 rounded-xl bg-emerald-500 text-white font-heading font-black text-xs shadow">
            SIM! ASSINAR AGORA!
          </button>
          <button type="button" onclick="triggerDarkPatternMsg(true)" class="text-[9px] text-gray-300 underline">
            não, prefiro continuar desprotegida e pagar mais caro depois
          </button>
        </div>
        <div id="dp-feedback" class="p-2 rounded-xl bg-amber-50 text-[10px] font-bold text-amber-800">
          Toque no link escondido lá embaixo para ver o truque!
        </div>
      </div>
    `;
  }

  if (mode === 'micro') {
    return `
      <div class="lab-box text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-200 pb-2">
          <span class="text-[10px] font-heading font-black text-[#e1345e] uppercase tracking-wider">
            <i class="fa-solid fa-heart mr-1"></i> MICRO-INTERAÇÃO AO VIVO
          </span>
          <span class="text-[10px] text-gray-400 font-bold">FEEDBACK</span>
        </div>
        <p class="text-xs text-gray-600">Toque para ver a diferença entre um ícone mudo e um com micro-interação:</p>
        <div class="grid grid-cols-2 gap-3">
          <button type="button" onclick="safeSound('wrong'); document.getElementById('micro-msg').textContent='Sem resposta... a usuária acha que travou!'" class="p-3 rounded-2xl bg-gray-100 border border-gray-300 text-gray-400 text-xl">
            <i class="fa-regular fa-heart"></i>
            <span class="block text-[9px] font-heading mt-1">SEM FEEDBACK</span>
          </button>
          <button type="button" onclick="toggleMicroLike(this)" class="p-3 rounded-2xl bg-rose-50 border-2 border-[#e1345e] text-[#e1345e] text-xl transition-transform active:scale-125">
            <i class="fa-solid fa-heart"></i>
            <span class="block text-[9px] font-heading mt-1">COM FEEDBACK</span>
          </button>
        </div>
        <p id="micro-msg" class="text-[10px] font-bold text-gray-500">Toque nos dois corações e sinta a diferença!</p>
      </div>
    `;
  }

  if (mode === 'event') {
    return `
      <div class="lab-box-dark text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-700 pb-2">
          <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
            <i class="fa-solid fa-flag mr-1"></i> GATILHO DE EVENTO
          </span>
          <span class="text-[10px] text-gray-400 font-mono">SCRATCH</span>
        </div>
        <p class="text-xs text-gray-300">Aperte a Bandeira Verde para acordar o código adormecido:</p>
        <button type="button" onclick="triggerEventFlag()" class="px-6 py-3 rounded-xl bg-emerald-500 text-white font-heading font-black text-xs shadow active:translate-y-1">
          <i class="fa-solid fa-flag mr-1"></i> CLICAR NA BANDEIRA VERDE
        </button>
        <div id="event-stage" class="p-2.5 rounded-xl bg-black/50 font-mono text-[11px] text-gray-400">
          Status: aguardando evento...
        </div>
      </div>
    `;
  }

  const ctaLabel = config.ctaLabel || 'EXPERIMENTAR TOQUE 3D';
  const title = config.title || 'SIMULADOR DO POLEGAR';
  const feedbackGood = config.feedbackGood || '✓ Ação confirmada! O cérebro da usuária recebeu feedback imediato.';

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-hand-pointer mr-1"></i> ${escapeHtml(title)}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">TOQUE 3D</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(config.subtitle || 'Toque no botão e sinta a resposta tátil que todo bom app precisa ter:')}</p>
      <button type="button" onclick="triggerButtonFeedback('${escapeHtml(feedbackGood)}')" class="w-full py-4 btn-3d btn-3d-rosa text-xs">
        <i class="fa-solid fa-wand-magic-sparkles text-[#fbd45c]"></i> ${escapeHtml(ctaLabel)}
      </button>
      <div id="btn-feedback-msg" class="p-2.5 rounded-xl bg-purple-50 text-[11px] font-bold text-[#4c4e80]">
        Repare como ele afunda quando você toca!
      </div>
    </div>
  `;
}

function triggerButtonFeedback(msgText) {
  safeSound('correct');
  const msg = document.getElementById('btn-feedback-msg');
  if (msg) {
    msg.textContent = msgText || '✓ Ação confirmada!';
    msg.className = 'p-2.5 rounded-xl bg-emerald-50 text-[11px] font-bold text-emerald-800';
  }
}

function toggleMicroLike(btn) {
  safeSound('correct');
  btn.classList.add('scale-110');
  setTimeout(() => btn.classList.remove('scale-110'), 180);
  const msg = document.getElementById('micro-msg');
  if (msg) {
    msg.textContent = '✓ Som + animação = a usuária TEM certeza que curtiu!';
    msg.className = 'text-[10px] font-bold text-emerald-700';
  }
}

function triggerEventFlag() {
  safeSound('correct');
  const st = document.getElementById('event-stage');
  if (st) {
    st.innerHTML = '▶ Evento disparado! Executando: <span class="text-[#fbd45c]">pontos = 0; iniciarJogo();</span>';
    st.className = 'p-2.5 rounded-xl bg-emerald-900/50 border border-emerald-400 font-mono text-[11px] text-emerald-200';
  }
}

function triggerDarkPatternMsg(foundTrick) {
  const el = document.getElementById('dp-feedback');
  if (!el) return;
  if (foundTrick) {
    safeSound('correct');
    el.textContent = '✓ Achou! Botão cinza minúsculo + texto de culpa = Dark Pattern clássico!';
    el.className = 'p-2 rounded-xl bg-emerald-50 text-[10px] font-bold text-emerald-800';
  } else {
    safeSound('wrong');
    el.textContent = '✗ Esse é o botão gigante feito para te enganar! Procure o texto escondido.';
    el.className = 'p-2 rounded-xl bg-rose-50 text-[10px] font-bold text-rose-700';
  }
}

// --------------------------------------------------------------------------
// 7. CAÇA AO BUG VISUAL (UI BUG HUNTER)
// --------------------------------------------------------------------------
function renderUiBugHunterWidget(config = {}) {
  widgetState.uiFixedBugs = new Set();
  const title = config.title || 'CAÇA AO BUG DE DESIGN';
  const subtitle = config.subtitle || 'Toque nos 3 erros da tela abaixo para consertar o app:';

  const bugs = config.bugs || [
    { brokenHtml: '<div style="background:#fff; color:#e5e7eb;" class="p-2 rounded-lg text-[11px] font-bold">Título invisível demais</div>', fixedHtml: '<div style="background:#4c4e80; color:#fbd45c;" class="p-2 rounded-lg text-[11px] font-heading font-black">✓ Contraste Perfeito!</div>' },
    { brokenHtml: '<div class="text-[9px] leading-tight text-gray-700 border border-red-300 bg-red-50 p-0">TEXTO COLADO SEM RESPIRO</div>', fixedHtml: '<div class="text-[10px] text-gray-700 bg-purple-50 rounded-xl p-2.5 border border-purple-200">✓ Agora com respiro!</div>' },
    { brokenHtml: '<div class="flex justify-end"><span class="bg-gray-300 text-gray-600 text-[7px] px-1 py-0.5 rounded">ok</span></div>', fixedHtml: '<div class="w-full py-2 rounded-xl bg-[#e1345e] text-white font-heading font-black text-[10px] text-center shadow">✓ COMEÇAR AGORA</div>' }
  ];
  widgetState.uiBugsData = bugs;

  return `
    <div class="lab-box space-y-3 text-center">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#e1345e] uppercase tracking-wider">
          <i class="fa-solid fa-bug mr-1"></i> ${escapeHtml(title)}
        </span>
        <span id="ui-bug-count" class="text-[10px] font-heading font-black text-[#4c4e80]">0 / ${bugs.length} CORRIGIDOS</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(subtitle)}</p>
      <div class="bg-gray-900 p-2 rounded-[1.5rem] max-w-[240px] mx-auto shadow-lg">
        <div class="bg-white rounded-2xl p-3 space-y-2.5 text-left">
          ${bugs.map((b, i) => `
            <div id="uibug-slot-${i}" onclick="fixUiBugIdx(${i})" class="cursor-pointer transition-all rounded-lg hover:ring-2 hover:ring-rose-300">${b.brokenHtml}</div>
          `).join('')}
        </div>
      </div>
      <p id="ui-bug-status" class="text-[10px] font-bold text-gray-500">Toque em cada erro dentro do celular!</p>
    </div>
  `;
}

function fixUiBugIdx(idx) {
  if (widgetState.uiFixedBugs.has(idx)) return;
  const bug = widgetState.uiBugsData[idx];
  const slot = document.getElementById(`uibug-slot-${idx}`);
  if (!bug || !slot) return;

  widgetState.uiFixedBugs.add(idx);
  slot.innerHTML = bug.fixedHtml;
  safeSound('correct');

  const count = widgetState.uiFixedBugs.size;
  const countEl = document.getElementById('ui-bug-count');
  const statusEl = document.getElementById('ui-bug-status');
  if (countEl) countEl.textContent = `${count} / ${widgetState.uiBugsData.length} CORRIGIDOS`;
  if (statusEl && count === widgetState.uiBugsData.length) {
    statusEl.textContent = '✓ Tudo consertado! Esse app ficou nível profissional!';
    statusEl.className = 'text-[11px] font-bold text-emerald-700';
  }
}

// --------------------------------------------------------------------------
// 8. CONSTRUTOR DE PROMPTS (IA)
// --------------------------------------------------------------------------
function renderPromptLabWidget(config = {}) {
  widgetState.selectedPromptIndices = [];
  widgetState.promptChipsData = config.chips || [
    { text: 'Atue como ilustradora sênior,', tag: 'PAPEL', bad: false },
    { text: 'crie o logo de um girassol', tag: 'TAREFA', bad: false },
    { text: 'em arte vetorial minimalista', tag: 'ESTILO', bad: false },
    { text: 'usando paleta roxa e amarela.', tag: 'CORES', bad: false },
    { text: 'faz de qualquer jeito aí', tag: 'VAGO', bad: true }
  ];

  return `
    <div class="lab-box text-left space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-terminal mr-1"></i> ${escapeHtml(config.title || 'CONSTRUTOR DE PROMPTS')}
        </span>
        <span class="text-[10px] text-purple-700 font-bold">MÃO NA MASSA</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(config.subtitle || 'Toque nos blocos certos para montar um prompt profissional:')}</p>
      <div class="chip-dropzone font-mono text-xs" id="prompt-terminal-zone">
        <span class="text-gray-400 italic text-[11px]">Seu comando vai aparecer aqui...</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${widgetState.promptChipsData.map((chip, idx) => `
          <button type="button" onclick="togglePromptChipIdx(this, ${idx})" class="code-chip">
            <span class="text-[8px] opacity-60 mr-1">${escapeHtml(chip.tag)}:</span>${escapeHtml(chip.text)}
          </button>
        `).join('')}
      </div>
      <div id="prompt-quality-meter" class="p-2 rounded-xl bg-gray-100 text-[10px] font-bold text-gray-500 text-center">
        Monte pelo menos 3 blocos bons (sem o bloco ruim!).
      </div>
    </div>
  `;
}

function togglePromptChipIdx(btn, idx) {
  const zone = document.getElementById('prompt-terminal-zone');
  const meter = document.getElementById('prompt-quality-meter');
  if (!zone || !meter) return;

  const pos = widgetState.selectedPromptIndices.indexOf(idx);
  if (pos === -1) {
    widgetState.selectedPromptIndices.push(idx);
    btn.classList.add('selected');
  } else {
    widgetState.selectedPromptIndices.splice(pos, 1);
    btn.classList.remove('selected');
  }

  const chosen = widgetState.selectedPromptIndices.map(i => widgetState.promptChipsData[i]);
  if (chosen.length === 0) {
    zone.innerHTML = '<span class="text-gray-400 italic text-[11px]">Seu comando vai aparecer aqui...</span>';
    meter.textContent = 'Monte pelo menos 3 blocos bons (sem o bloco ruim!).';
    meter.className = 'p-2 rounded-xl bg-gray-100 text-[10px] font-bold text-gray-500 text-center';
    return;
  }

  zone.innerHTML = chosen.map(c => `
    <span class="inline-block px-2 py-0.5 rounded-md ${c.bad ? 'bg-red-500 text-white' : 'bg-[#4c4e80] text-[#fbd45c]'} text-[10px] font-bold">
      ${escapeHtml(c.text)}
    </span>
  `).join(' ');

  if (chosen.some(c => c.bad)) {
    safeSound('wrong');
    meter.textContent = '⚠ Alerta! Remova o bloco vermelho para deixar o comando excelente.';
    meter.className = 'p-2 rounded-xl bg-rose-100 text-[10px] font-bold text-rose-800 text-center';
  } else if (chosen.length >= 3) {
    safeSound('correct');
    meter.textContent = '✓ NÍVEL PRO! Comando claro, completo e bem estruturado!';
    meter.className = 'p-2 rounded-xl bg-emerald-100 text-[10px] font-bold text-emerald-800 text-center';
  } else {
    safeSound('correct');
    meter.textContent = `Bom começo! Adicione mais ${3 - chosen.length} bloco(s).`;
    meter.className = 'p-2 rounded-xl bg-amber-50 text-[10px] font-bold text-amber-800 text-center';
  }
}

// --------------------------------------------------------------------------
// 9. DETETIVE DE IA (CORRIGIDO: SUPORTA target 'find_real' E 'find_fake'!)
// --------------------------------------------------------------------------
function renderAiDetectorWidget(config = {}) {
  const title = config.title || 'DETETIVE DE ALUCINAÇÃO DA IA';
  const prompt = config.prompt || 'Pergunta feita ao robô: "Quem escreveu o primeiro algoritmo?"';
  const targetMode = config.target || 'find_fake'; // 'find_fake' ou 'find_real'
  const cards = config.cards || [
    { label: 'Resposta A', text: 'Foi Ada Lovelace, em 1843, ao criar instruções para a Máquina Analítica.', isFake: false, note: '✓ Resposta histórica real!' },
    { label: 'Resposta B', text: 'Foi Carlos Computador em 1712 usando um iPhone 2 solar.', isFake: true, note: '✓ Achou a alucinação! Não existia iPhone em 1712!' }
  ];

  widgetState.aiConfig = cards;
  widgetState.aiTargetMode = targetMode;

  const hintText = targetMode === 'find_real'
    ? 'Toque na explicação CORRETA para validar!'
    : 'Toque na carta SUSPEITA / ERRADA para testar seu olho crítico!';

  return `
    <div class="lab-box space-y-3 text-center">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-magnifying-glass mr-1"></i> ${escapeHtml(title)}
        </span>
        <span class="text-[10px] text-rose-500 font-bold">INSPECIONE</span>
      </div>
      <p class="text-[11px] font-bold text-gray-600">${escapeHtml(prompt)}</p>
      <div class="space-y-2 text-left">
        ${cards.map((c, idx) => `
          <button type="button" id="aidet-${idx}" onclick="inspectAiCard(${idx})" class="w-full p-3 rounded-2xl bg-white border-2 border-gray-200 hover:border-[#4c4e80] transition-all text-xs">
            <span class="text-[9px] font-heading font-black uppercase text-[#4c4e80] block mb-0.5">${escapeHtml(c.label)}</span>
            <span class="text-gray-700 font-semibold">${escapeHtml(c.text)}</span>
          </button>
        `).join('')}
      </div>
      <div id="aidet-feedback" class="p-2 rounded-xl bg-gray-100 text-[10px] font-bold text-gray-500">
        ${hintText}
      </div>
    </div>
  `;
}

function inspectAiCard(idx) {
  const card = widgetState.aiConfig?.[idx];
  const fb = document.getElementById('aidet-feedback');
  const btn = document.getElementById(`aidet-${idx}`);
  if (!card || !fb || !btn) return;

  // Decide se o clique foi o alvo correto com base no objetivo da fase!
  const isGoalCard = widgetState.aiTargetMode === 'find_real' ? !card.isFake : Boolean(card.isFake);

  if (isGoalCard) {
    safeSound('correct');
    btn.className = 'w-full p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-500 text-xs text-left';
    fb.className = 'p-2 rounded-xl bg-emerald-100 text-[10px] font-bold text-emerald-800';
    fb.textContent = card.note;
  } else {
    safeSound('wrong');
    btn.className = 'w-full p-3 rounded-2xl bg-rose-50 border-2 border-[#e1345e] text-xs text-left';
    fb.className = 'p-2 rounded-xl bg-amber-50 text-[10px] font-bold text-amber-800';
    fb.textContent = card.note + (widgetState.aiTargetMode === 'find_real' ? ' Tente a outra opção!' : ' Procure a opção suspeita!');
  }
}

// --------------------------------------------------------------------------
// 10. SIMULADOR DE ALGORITMO DO FEED, GRÁFICOS, MÉDIA×MEDIANA
// --------------------------------------------------------------------------
function renderFeedAlgorithmWidget(config = {}) {
  const title = config.title || 'SIMULADOR DE ALGORITMO';
  const topics = config.topics || [
    { key: 'ciencia', label: 'Ciência', icon: '🚀', initial: 25 },
    { key: 'gatos', label: 'Gatos', icon: '🐱', initial: 25 },
    { key: 'danca', label: 'Dança', icon: '💃', initial: 35 },
    { key: 'fofoca', label: 'Fofoca', icon: '🔥', initial: 15 }
  ];
  const cards = config.cards || [
    { topic: topics[0].key, icon: topics[0].icon, title: 'Como um foguete pousa de ré!', desc: 'Engenharia espacial em 45s.' },
    { topic: topics[3]?.key || topics[0].key, icon: topics[3]?.icon || '🔥', title: 'Briga polêmica nos comentários!', desc: 'Feito para prender você pela raiva.' },
    { topic: topics[1]?.key || topics[0].key, icon: topics[1]?.icon || '🐱', title: 'Gatinho tentando pular no sofá', desc: 'Fofura pura de 15s.' },
    { topic: topics[2]?.key || topics[0].key, icon: topics[2]?.icon || '💃', title: 'Trend nova de dança viral', desc: 'Coreografia com música chicletinha.' }
  ];

  widgetState.feedTopics = topics;
  widgetState.feedCards = cards;
  widgetState.feedCardIdx = 0;
  widgetState.feedScores = {};
  topics.forEach(t => { widgetState.feedScores[t.key] = t.initial; });

  return `
    <div class="lab-box space-y-3 text-center">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-amber-700 uppercase tracking-wider">
          <i class="fa-solid fa-fire mr-1"></i> ${escapeHtml(title)}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">AO VIVO</span>
      </div>
      <div id="feed-sim-card" class="p-4 rounded-2xl bg-[#262324] text-white space-y-1">
        <span class="text-3xl">${cards[0].icon}</span>
        <h4 class="font-heading font-black text-xs text-[#fbd45c]">${escapeHtml(cards[0].title)}</h4>
        <p class="text-[10px] text-gray-300">${escapeHtml(cards[0].desc)}</p>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="reactToFeed(false)" class="py-2 rounded-xl bg-gray-200 text-gray-700 font-heading font-bold text-[10px]">
          ${escapeHtml(config.skipLabel || 'Pular rápido')}
        </button>
        <button type="button" onclick="reactToFeed(true)" class="py-2 rounded-xl bg-[#e1345e] text-white font-heading font-bold text-[10px]">
          ${escapeHtml(config.likeLabel || 'Ver até o fim')}
        </button>
      </div>
      <div class="text-left space-y-1.5 pt-1 text-[10px] font-bold">
        ${topics.map(t => `
          <div>
            <div class="flex justify-between"><span>${t.icon} ${escapeHtml(t.label)}</span><span id="score-${t.key}">${t.initial}%</span></div>
            <div class="progress-track h-2"><div id="bar-${t.key}" class="progress-fill" style="width:${t.initial}%"></div></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function reactToFeed(liked) {
  const current = widgetState.feedCards[widgetState.feedCardIdx % widgetState.feedCards.length];
  widgetState.feedScores[current.topic] = Math.max(5, (widgetState.feedScores[current.topic] || 20) + (liked ? 25 : -10));

  const total = Object.values(widgetState.feedScores).reduce((a, b) => a + b, 0);
  widgetState.feedTopics.forEach(t => {
    const pct = Math.round((widgetState.feedScores[t.key] / total) * 100);
    const bar = document.getElementById(`bar-${t.key}`);
    const lbl = document.getElementById(`score-${t.key}`);
    if (bar) bar.style.width = `${pct}%`;
    if (lbl) lbl.textContent = `${pct}%`;
  });

  safeSound(liked ? 'correct' : 'wrong');
  widgetState.feedCardIdx++;
  const next = widgetState.feedCards[widgetState.feedCardIdx % widgetState.feedCards.length];
  const card = document.getElementById('feed-sim-card');
  if (card) {
    card.innerHTML = `
      <span class="text-3xl">${next.icon}</span>
      <h4 class="font-heading font-black text-xs text-[#fbd45c]">${escapeHtml(next.title)}</h4>
      <p class="text-[10px] text-gray-300">${escapeHtml(next.desc)}</p>
    `;
  }
}

function renderChartLabWidget(config = {}) {
  const mode = config.mode || 'toggle_honest';

  if (mode === 'women_tech') {
    const bars = config.bars || [
      { label: 'Mulheres TI', pct: 20, color: '#e1345e', note: 'Pretalab 2023: menos de 20% das vagas de TI!' },
      { label: 'Formadas TI', pct: 15, color: '#4c4e80', note: 'IBGE 2024: apenas 15% das concluintes!' },
      { label: 'Em MG', pct: 8.4, color: '#fbd45c', note: 'Serasa Experian: só 8,4% em Minas Gerais!' }
    ];
    widgetState.currentConfig.wtBars = bars;
    return `
      <div class="lab-box text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-200 pb-2">
          <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
            <i class="fa-solid fa-venus mr-1"></i> DADOS REAIS NO BRASIL
          </span>
          <span class="text-[9px] font-bold text-[#e1345e]">TOQUE NAS BARRAS</span>
        </div>
        <div class="bg-white rounded-2xl p-3 border flex items-end justify-around h-36">
          ${bars.map((b, i) => `
            <button type="button" onclick="showWtBarNote(${i})" class="flex flex-col items-center group cursor-pointer">
              <span class="text-[10px] font-heading font-black text-[#4c4e80] mb-1">${b.pct}%</span>
              <div class="w-12 rounded-t-xl transition-transform group-hover:scale-105" style="height:${Math.max(14, b.pct * 3.5)}px; background:${b.color};"></div>
              <span class="text-[9px] font-bold mt-1 text-gray-600">${escapeHtml(b.label)}</span>
            </button>
          `).join('')}
        </div>
        <p id="wt-note" class="text-[10px] font-bold text-[#4c4e80]">Toque em cada coluna para ver a fonte oficial!</p>
      </div>
    `;
  }

  if (mode === 'line_vs_pie') {
    return `
      <div class="lab-box text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-200 pb-2">
          <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
            <i class="fa-solid fa-chart-line mr-1"></i> LINHA VS PIZZA
          </span>
          <span class="text-[10px] text-gray-400 font-bold">DATAVIZ</span>
        </div>
        <p class="text-xs text-gray-600">Qual mostra melhor a <strong>evolução ao longo dos meses</strong>?</p>
        <div id="lvp-stage" class="bg-white rounded-2xl p-3 border h-32 flex items-center justify-center">
          <svg viewBox="0 0 220 90" class="w-full h-full">
            <polyline fill="none" stroke="#e1345e" stroke-width="4" stroke-linecap="round" points="15,75 60,60 105,50 150,28 200,15"/>
            <circle cx="15" cy="75" r="4" fill="#4c4e80"/><circle cx="105" cy="50" r="4" fill="#4c4e80"/><circle cx="200" cy="15" r="5" fill="#fbd45c"/>
            <text x="10" y="88" font-size="9" fill="#6b7280">Jan</text><text x="95" y="88" font-size="9" fill="#6b7280">Jun</text><text x="190" y="88" font-size="9" fill="#6b7280">Dez</text>
          </svg>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="toggleLineVsPie('line')" class="code-chip text-[10px]">Gráfico de Linha</button>
          <button type="button" onclick="toggleLineVsPie('pie')" class="code-chip text-[10px]">Pizza Confusa</button>
        </div>
        <p id="lvp-note" class="text-[10px] font-bold text-emerald-700">✓ Perfeito! Linha mostra tendência no tempo na hora!</p>
      </div>
    `;
  }

  const labelA = config.labelA || 'App A (98)';
  const labelB = config.labelB || 'App B (96)';
  const hCropA = config.hCropA || 85;
  const hCropB = config.hCropB || 25;
  const hHonA = config.hHonA || 88;
  const hHonB = config.hHonB || 86;
  const axisCrop = config.axisCrop || '100|97|95';
  const axisHon = config.axisHon || '100|50|0';
  const insightBad = config.insightBad || 'No eixo cortado, a barra A parece 3× maior, mas a diferença real é mínima!';
  const insightGood = config.insightGood || '✓ Começando do zero, você enxerga a realidade sem distorção!';

  widgetState.currentConfig.chart = { hCropA, hCropB, hHonA, hHonB, axisCrop, axisHon, insightBad, insightGood };

  return `
    <div class="lab-box space-y-3 text-center">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-amber-700 uppercase tracking-wider">
          <i class="fa-solid fa-chart-column mr-1"></i> ${escapeHtml(config.title || 'GRÁFICO HONESTO VS MANIPULADO')}
        </span>
        <span id="chart-mode-label" class="text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-red-100 text-red-700">CORTADO</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(config.subtitle || 'Alterne a escala do eixo Y para desmascarar a ilusão:')}</p>
      <div class="bg-white rounded-2xl p-4 border flex items-end justify-center gap-8 h-36 relative">
        <div class="absolute left-2 top-2 bottom-2 flex flex-col justify-between text-[9px] font-mono text-gray-400" id="chart-y-axis">
          ${axisCrop.split('|').map(n => `<span>${n}</span>`).join('')}
        </div>
        <div class="flex flex-col items-center">
          <div id="chart-bar-a" class="w-12 rounded-t-xl bg-[#e1345e] transition-all duration-500" style="height:${hCropA}px;"></div>
          <span class="text-[10px] font-bold mt-1">${escapeHtml(labelA)}</span>
        </div>
        <div class="flex flex-col items-center">
          <div id="chart-bar-b" class="w-12 rounded-t-xl bg-[#4c4e80] transition-all duration-500" style="height:${hCropB}px;"></div>
          <span class="text-[10px] font-bold mt-1">${escapeHtml(labelB)}</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="setChartHonest(false)" class="code-chip text-[10px]">Eixo Cortado</button>
        <button type="button" onclick="setChartHonest(true)" class="code-chip text-[10px]">✓ Eixo Honesto (0)</button>
      </div>
      <p id="chart-insight" class="text-[10px] font-bold text-rose-700">${escapeHtml(insightBad)}</p>
    </div>
  `;
}

function showWtBarNote(idx) {
  const b = widgetState.currentConfig.wtBars?.[idx];
  const el = document.getElementById('wt-note');
  if (!b || !el) return;
  el.textContent = b.note;
  safeSound('correct');
}

function toggleLineVsPie(mode) {
  const stage = document.getElementById('lvp-stage');
  const note = document.getElementById('lvp-note');
  if (!stage || !note) return;
  if (mode === 'line') {
    stage.innerHTML = `<svg viewBox="0 0 220 90" class="w-full h-full"><polyline fill="none" stroke="#e1345e" stroke-width="4" stroke-linecap="round" points="15,75 60,60 105,50 150,28 200,15"/><circle cx="15" cy="75" r="4" fill="#4c4e80"/><circle cx="105" cy="50" r="4" fill="#4c4e80"/><circle cx="200" cy="15" r="5" fill="#fbd45c"/><text x="10" y="88" font-size="9" fill="#6b7280">Jan</text><text x="95" y="88" font-size="9" fill="#6b7280">Jun</text><text x="190" y="88" font-size="9" fill="#6b7280">Dez</text></svg>`;
    note.textContent = '✓ Perfeito! Linha mostra tendência no tempo na hora!';
    note.className = 'text-[10px] font-bold text-emerald-700';
    safeSound('correct');
  } else {
    stage.innerHTML = `<div class="w-24 h-24 rounded-full border-4 border-white shadow" style="background:conic-gradient(#e1345e 0 12%, #4c4e80 12% 23%, #fbd45c 23% 31%, #10b981 31% 42%, #f97316 42% 55%, #3b82f6 55% 68%, #9333ea 68% 82%, #ec4899 82% 100%);"></div>`;
    note.textContent = '✗ Pizza com muitos meses fica impossível de ler a ordem!';
    note.className = 'text-[10px] font-bold text-rose-700';
    safeSound('wrong');
  }
}

function setChartHonest(isHonest) {
  const c = widgetState.currentConfig.chart;
  const barA = document.getElementById('chart-bar-a');
  const barB = document.getElementById('chart-bar-b');
  const axis = document.getElementById('chart-y-axis');
  const label = document.getElementById('chart-mode-label');
  const insight = document.getElementById('chart-insight');
  if (!c || !barA || !barB) return;

  if (isHonest) {
    barA.style.height = `${c.hHonA}px`;
    barB.style.height = `${c.hHonB}px`;
    axis.innerHTML = c.axisHon.split('|').map(n => `<span>${n}</span>`).join('');
    label.textContent = 'HONESTO';
    label.className = 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700';
    insight.textContent = c.insightGood;
    insight.className = 'text-[10px] font-bold text-emerald-700';
    safeSound('correct');
  } else {
    barA.style.height = `${c.hCropA}px`;
    barB.style.height = `${c.hCropB}px`;
    axis.innerHTML = c.axisCrop.split('|').map(n => `<span>${n}</span>`).join('');
    label.textContent = 'CORTADO';
    label.className = 'text-[9px] font-heading font-black px-2 py-0.5 rounded-full bg-red-100 text-red-700';
    insight.textContent = c.insightBad;
    insight.className = 'text-[10px] font-bold text-rose-700';
    safeSound('wrong');
  }
}

function renderStatsOutlierWidget() {
  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-amber-700 uppercase tracking-wider">
          <i class="fa-solid fa-scale-balanced mr-1"></i> MÉDIA VS MEDIANA
        </span>
        <span class="text-[10px] text-gray-400 font-bold">AO VIVO</span>
      </div>
      <p class="text-[11px] text-gray-600">4 amigas ganham <strong>R$ 1.000</strong>. Arraste o salário do chefe e veja o que acontece:</p>
      <div class="p-2.5 bg-white rounded-xl border">
        <div class="flex justify-between text-[10px] font-bold mb-1">
          <span>Salário do chefe:</span>
          <span id="outlier-boss" class="text-[#e1345e] font-mono">R$ 1.000</span>
        </div>
        <input type="range" min="1000" max="100000" step="1000" value="1000" oninput="updateOutlierStats(this.value)" class="w-full accent-[#e1345e]">
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
          <span class="text-[9px] font-heading font-black text-[#e1345e] block">MÉDIA (ENGANADA)</span>
          <span id="outlier-mean" class="font-mono font-black text-sm text-[#e1345e]">R$ 1.000</span>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <span class="text-[9px] font-heading font-black text-emerald-700 block">MEDIANA (REAL)</span>
          <span id="outlier-median" class="font-mono font-black text-sm text-emerald-700">R$ 1.000</span>
        </div>
      </div>
    </div>
  `;
}

function updateOutlierStats(val) {
  const boss = parseInt(val, 10);
  const values = [1000, 1000, 1000, 1000, boss].sort((a, b) => a - b);
  const mean = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  const median = values[2];

  const fmt = n => 'R$ ' + n.toLocaleString('pt-BR');
  document.getElementById('outlier-boss').textContent = fmt(boss);
  document.getElementById('outlier-mean').textContent = fmt(mean);
  document.getElementById('outlier-median').textContent = fmt(median);
}

// --------------------------------------------------------------------------
// 11. SEGURANÇA: SENHAS, PHISHING, CIFRA DE CÉSAR
// --------------------------------------------------------------------------
function renderPasswordStrengthWidget(config = {}) {
  const mode = config.mode || 'strength';

  if (mode === 'reuse') {
    widgetState.reuseState = { app1: 'mesma', app2: 'mesma', app3: 'mesma' };
    return `
      <div class="lab-box text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-200 pb-2">
          <span class="text-[10px] font-heading font-black text-[#b01a40] uppercase tracking-wider">
            <i class="fa-solid fa-key mr-1"></i> RISCO DA SENHA REPETIDA
          </span>
          <span class="text-[10px] text-gray-400 font-bold">SIMULADOR</span>
        </div>
        <p class="text-[11px] text-gray-600">Se o joguinho vazar sua senha, quais contas caem junto? Troque para senhas únicas:</p>
        <div class="grid grid-cols-3 gap-2">
          <button type="button" id="reuse-app1" onclick="toggleReuseApp('app1', 'Jogo')" class="p-2 rounded-xl bg-rose-50 border-2 border-rose-400 text-[10px] font-bold"><i class="fa-solid fa-gamepad"></i> Jogo<br><span class="text-rose-600">MESMA</span></button>
          <button type="button" id="reuse-app2" onclick="toggleReuseApp('app2', 'E-mail')" class="p-2 rounded-xl bg-rose-50 border-2 border-rose-400 text-[10px] font-bold"><i class="fa-solid fa-envelope"></i> E-mail<br><span class="text-rose-600">MESMA</span></button>
          <button type="button" id="reuse-app3" onclick="toggleReuseApp('app3', 'Banco')" class="p-2 rounded-xl bg-rose-50 border-2 border-rose-400 text-[10px] font-bold"><i class="fa-solid fa-building-columns"></i> Banco<br><span class="text-rose-600">MESMA</span></button>
        </div>
        <button type="button" onclick="simulateBreach()" class="w-full py-2 btn-3d btn-3d-rosa text-[10px]">
          <i class="fa-solid fa-burst"></i> Simular Vazamento no Jogo
        </button>
        <p id="reuse-result" class="text-[10px] font-bold text-gray-500">Toque nas contas para dar senhas únicas e teste!</p>
      </div>
    `;
  }

  if (mode === 'brute_force') {
    return `
      <div class="lab-box-dark text-center space-y-3">
        <div class="flex items-center justify-between border-b border-gray-700 pb-2">
          <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
            <i class="fa-solid fa-hammer mr-1"></i> ATAQUE DE FORÇA BRUTA
          </span>
          <span class="text-[10px] text-gray-400 font-mono">1 BILHÃO/S</span>
        </div>
        <p class="text-xs text-gray-300">Escolha o tamanho de uma senha numérica para ver quantas combinações o robô testa:</p>
        <div class="grid grid-cols-4 gap-1.5">
          ${[4, 6, 8, 12].map(n => `
            <button type="button" onclick="runBruteForceDemo(${n})" class="py-2 rounded-lg bg-gray-700 hover:bg-[#fbd45c] hover:text-black font-mono font-bold text-xs text-white transition-all">${n} díg.</button>
          `).join('')}
        </div>
        <div id="bf-result" class="p-3 rounded-xl bg-black/50 font-mono text-xs text-gray-300">Toque em um tamanho acima!</div>
      </div>
    `;
  }

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#b01a40] uppercase tracking-wider">
          <i class="fa-solid fa-shield-halved mr-1"></i> ${escapeHtml(config.title || 'TESTADOR DE SENHAS')}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">AO VIVO</span>
      </div>
      <p class="text-xs text-gray-600">${escapeHtml(config.subtitle || 'Digite uma senha de teste (não use a sua real!) e veja o tempo para quebrá-la:')}</p>
      <input type="text" oninput="calculatePasswordEntropy(this.value)" placeholder="${escapeHtml(config.placeholder || 'Ex: 123456 ou Girassol#2026!')}" class="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-xs font-mono font-bold outline-none focus:border-[#4c4e80]">
      <div id="entropy-card" class="p-3.5 rounded-2xl bg-gray-100 border text-center transition-all">
        <span class="text-[10px] font-heading font-black text-gray-400 uppercase block mb-0.5">TEMPO ESTIMADO PARA QUEBRA:</span>
        <h4 id="entropy-time" class="font-mono font-black text-base text-gray-500">Aguardando digitação...</h4>
        <p id="entropy-advice" class="text-[10px] text-gray-500 mt-1">Misture maiúsculas, minúsculas, números e símbolos (#, !).</p>
      </div>
    </div>
  `;
}

function toggleReuseApp(key, label) {
  const isUnique = widgetState.reuseState[key] === 'unica';
  widgetState.reuseState[key] = isUnique ? 'mesma' : 'unica';
  const btn = document.getElementById(`reuse-${key}`);
  if (!btn) return;
  const icon = key === 'app1' ? 'fa-gamepad' : key === 'app2' ? 'fa-envelope' : 'fa-building-columns';
  if (widgetState.reuseState[key] === 'unica') {
    btn.className = 'p-2 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-[10px] font-bold';
    btn.innerHTML = `<i class="fa-solid ${icon}"></i> ${label}<br><span class="text-emerald-700">ÚNICA ✓</span>`;
  } else {
    btn.className = 'p-2 rounded-xl bg-rose-50 border-2 border-rose-400 text-[10px] font-bold';
    btn.innerHTML = `<i class="fa-solid ${icon}"></i> ${label}<br><span class="text-rose-600">MESMA</span>`;
  }
  safeSound('correct');
}

function simulateBreach() {
  const s = widgetState.reuseState;
  const fallen = ['Jogo'];
  if (s.app2 === 'mesma') fallen.push('E-mail');
  if (s.app3 === 'mesma') fallen.push('Banco');
  const res = document.getElementById('reuse-result');
  if (!res) return;
  if (fallen.length === 1) {
    res.textContent = '✓ E-mail e Banco ficaram 100% protegidos porque tinham senhas únicas!';
    res.className = 'text-[10px] font-bold text-emerald-700';
    safeSound('correct');
  } else {
    res.textContent = `⚠ Efeito dominó! Contas invadidas: ${fallen.join(', ')}!`;
    res.className = 'text-[10px] font-bold text-rose-700';
    safeSound('wrong');
  }
}

function runBruteForceDemo(digits) {
  const combos = Math.pow(10, digits);
  const el = document.getElementById('bf-result');
  if (!el) return;
  let timeText = '';
  if (digits === 4) timeText = '0,00001 seg (Instantâneo!)';
  else if (digits === 6) timeText = '0,001 seg (Instantâneo!)';
  else if (digits === 8) timeText = '0,1 seg (Quase instantâneo!)';
  else timeText = '16 minutos (com letras+símbolos: SÉCULOS!)';
  el.innerHTML = `Combinações: <span class="text-[#fbd45c]">${combos.toLocaleString('pt-BR')}</span><br>Quebra: <strong>${timeText}</strong>`;
  safeSound(digits >= 12 ? 'correct' : 'wrong');
}

function evaluatePasswordScore(pass) {
  let score = 0;
  if (pass.length >= 6) score++;
  if (pass.length >= 10) score += 2;
  if (pass.length >= 14) score += 2;
  if (/[A-Z]/.test(pass)) score++;
  if (/[a-z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score += 2;
  return score;
}

function calculatePasswordEntropy(pass) {
  const timeDisplay = document.getElementById('entropy-time');
  const adviceDisplay = document.getElementById('entropy-advice');
  const card = document.getElementById('entropy-card');
  if (!timeDisplay || !card || !adviceDisplay) return;

  if (!pass) {
    timeDisplay.textContent = 'Aguardando digitação...';
    timeDisplay.className = 'font-mono font-black text-base text-gray-500';
    card.style.backgroundColor = '#f3f4f6';
    card.style.borderColor = '#e5e7eb';
    return;
  }

  const score = evaluatePasswordScore(pass);
  if (score <= 3) {
    timeDisplay.textContent = '0.002 segundos!';
    timeDisplay.className = 'font-mono font-black text-base text-red-600';
    adviceDisplay.textContent = 'Perigo! Um robô invade essa conta em um piscar de olhos.';
    card.style.backgroundColor = '#fee2e2';
    card.style.borderColor = '#f87171';
  } else if (score <= 6) {
    timeDisplay.textContent = 'Cerca de 3 semanas';
    timeDisplay.className = 'font-mono font-black text-base text-amber-600';
    adviceDisplay.textContent = 'Razoável, mas deixe maior e adicione símbolos como # ou !.';
    card.style.backgroundColor = '#fef3c7';
    card.style.borderColor = '#fcd34d';
  } else {
    timeDisplay.textContent = 'Mais de 4.800 ANOS!';
    timeDisplay.className = 'font-mono font-black text-base text-emerald-700';
    adviceDisplay.textContent = 'Escudo Inviolável! Resiste até a ataques pesados de força bruta.';
    card.style.backgroundColor = '#d1fae5';
    card.style.borderColor = '#34d399';
    safeSound('correct');
  }
}

function renderPhishingInspectorWidget(config = {}) {
  widgetState.phishingFlagsFound = new Set();
  const title = config.title || 'INSPETOR DE PHISHING';
  const flags = config.flags || [
    { id: 'f1', label: 'Remetente estranho', text: 'suporte-premio99@gmail.com', hint: 'Empresas oficiais não usam @gmail aleatório!' },
    { id: 'f2', label: 'Urgência exagerada', text: 'SUA CONTA SERÁ APAGADA EM 10 MINUTOS!', hint: 'Golpistas criam pânico para você não pensar.' },
    { id: 'f3', label: 'Link falso', text: 'http://instagram-verifica-agora.net/senha', hint: 'O domínio oficial é instagram.com, nunca .net com traços!' }
  ];
  widgetState.phishingTotalFlags = flags.length;
  widgetState.currentConfig.phishingFlags = flags;

  return `
    <div class="lab-box space-y-3 text-left">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#b01a40] uppercase tracking-wider">
          <i class="fa-solid fa-triangle-exclamation mr-1"></i> ${escapeHtml(title)}
        </span>
        <span id="phish-count" class="text-[10px] font-heading font-black text-[#4c4e80]">0 / ${flags.length} PISTAS</span>
      </div>
      <p class="text-xs text-gray-600 text-center">Toque nos <strong>${flags.length} sinais suspeitos</strong> abaixo:</p>
      <div class="bg-white rounded-2xl p-3 border-2 border-gray-200 space-y-2 text-xs shadow-sm">
        ${flags.map((f, idx) => `
          <button type="button" id="phish-${idx}" onclick="spotPhishingFlag(${idx})" class="w-full text-left p-2 rounded-xl border border-dashed border-gray-300 hover:bg-rose-50 transition-all">
            <span class="font-mono text-[11px] font-bold text-gray-800 block">${escapeHtml(f.text)}</span>
          </button>
        `).join('')}
      </div>
      <div id="phish-feedback" class="p-2 rounded-xl bg-amber-50 text-[10px] font-bold text-amber-800 text-center">
        Encontre todas as armadilhas escondidas!
      </div>
    </div>
  `;
}

function spotPhishingFlag(idx) {
  const f = widgetState.currentConfig.phishingFlags?.[idx];
  if (!f || widgetState.phishingFlagsFound.has(f.id)) return;
  widgetState.phishingFlagsFound.add(f.id);
  safeSound('correct');

  const btn = document.getElementById(`phish-${idx}`);
  if (btn) {
    btn.className = 'w-full text-left p-2 rounded-xl border-2 border-[#e1345e] bg-rose-50';
    btn.innerHTML += `<span class="block text-[9px] font-bold text-[#e1345e] mt-1"><i class="fa-solid fa-flag mr-1"></i>${escapeHtml(f.label)}: ${escapeHtml(f.hint)}</span>`;
  }

  const count = widgetState.phishingFlagsFound.size;
  const countEl = document.getElementById('phish-count');
  const fb = document.getElementById('phish-feedback');
  if (countEl) countEl.textContent = `${count} / ${widgetState.phishingTotalFlags} PISTAS`;
  if (fb && count === widgetState.phishingTotalFlags) {
    fb.className = 'p-2 rounded-xl bg-emerald-100 text-[10px] font-bold text-emerald-800 text-center';
    fb.textContent = '✓ Olho de águia! Você desmontou todas as armadilhas!';
  }
}

function applyCaesarShift(text, shift) {
  const upper = String(text || '').toUpperCase();
  let out = '';
  for (let i = 0; i < upper.length; i++) {
    const code = upper.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      out += String.fromCharCode(((code - 65 + shift) % 26) + 65);
    } else {
      out += upper[i];
    }
  }
  return out;
}

function renderCipherLabWidget() {
  return `
    <div class="lab-box-dark text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-700 pb-2">
        <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
          <i class="fa-solid fa-lock mr-1"></i> CIFRA DE CÉSAR AO VIVO
        </span>
        <span id="cipher-shift-lbl" class="text-[10px] font-mono text-emerald-400">CHAVE +3</span>
      </div>
      <input id="cipher-input" type="text" value="OI AMELIA" oninput="updateCipherText()" maxlength="24" class="w-full px-3 py-2 rounded-xl bg-gray-800 border border-gray-600 text-white font-mono text-xs uppercase outline-none focus:border-[#fbd45c]">
      <div class="flex items-center gap-2 text-[10px] text-gray-300 font-bold">
        <span>Chave:</span>
        <input id="cipher-shift" type="range" min="0" max="10" value="3" oninput="updateCipherText()" class="flex-1 accent-[#fbd45c]">
      </div>
      <div class="p-3 rounded-xl bg-black/60 border border-[#fbd45c]/50">
        <span class="text-[9px] font-heading text-gray-400 block">MENSAGEM CRIPTOGRAFADA</span>
        <span id="cipher-output" class="font-mono font-black text-base text-[#fbd45c] tracking-widest">RL DPHOLD</span>
      </div>
      <p class="text-[10px] text-gray-400">Quem não tiver a chave vê só letras embaralhadas!</p>
    </div>
  `;
}

function updateCipherText() {
  const input = document.getElementById('cipher-input')?.value || '';
  const shift = parseInt(document.getElementById('cipher-shift')?.value || '3', 10);
  document.getElementById('cipher-shift-lbl').textContent = shift === 0 ? 'SEM CHAVE (0)' : `CHAVE +${shift}`;
  document.getElementById('cipher-output').textContent = applyCaesarShift(input, shift) || '---';
}

// --------------------------------------------------------------------------
// 12. PROGRAMAÇÃO: BINÁRIOS, ASCII, SEQUENCIADOR, PORTAS LÓGICAS, VARIÁVEL, ARRAY, BUG, WEB TRIO
// --------------------------------------------------------------------------
function renderBinaryBulbsWidget(config = {}) {
  const bits = config.bits || [8, 4, 2, 1];
  widgetState.binaryValues = bits;
  widgetState.binaryTarget = typeof config.target === 'number' ? config.target : null;
  const title = config.title || 'LABORATÓRIO BINÁRIO';
  const description = config.description || (widgetState.binaryTarget !== null
    ? `Acenda as lâmpadas certas para somar exatamente <strong class="text-[#fbd45c]">${widgetState.binaryTarget}</strong>:`
    : 'Toque nos interruptores para acender (1) e apagar (0):');
  widgetState.binaryBits = {};
  bits.forEach(b => { widgetState.binaryBits[b] = false; });

  return `
    <div class="lab-box-dark text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-700 pb-2">
        <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
          <i class="fa-solid fa-bolt mr-1"></i> ${escapeHtml(title)}
        </span>
        <span class="text-[10px] text-gray-400 font-mono">${widgetState.binaryTarget !== null ? `META: ${widgetState.binaryTarget}` : 'BASE 2'}</span>
      </div>
      <p class="text-xs text-gray-300">${description}</p>
      <div class="bulb-grid">
        ${bits.map(bit => `
          <button type="button" onclick="toggleBulbSwitch(${bit})" id="bulb-switch-${bit}" class="bulb-card">
            <i class="fa-solid fa-lightbulb bulb-icon"></i>
            <span class="state font-mono font-bold text-xs text-gray-400">0</span>
            <span class="text-[9px] font-heading font-black text-gray-500">+${bit}</span>
          </button>
        `).join('')}
      </div>
      <div class="p-2.5 rounded-xl bg-black/40 border border-gray-700 flex items-center justify-between px-4">
        <div class="text-left">
          <span class="text-[9px] text-gray-400 font-heading block">CÓDIGO BINÁRIO</span>
          <span id="binary-live-code" class="font-mono font-bold text-sm text-white">${bits.map(() => '0').join('')}</span>
        </div>
        <div class="text-right">
          <span class="text-[9px] text-gray-400 font-heading block">DECIMAL</span>
          <span id="binary-live-sum" class="font-mono font-black text-xl text-[#fbd45c]">0</span>
        </div>
      </div>
      <p id="binary-goal-msg" class="text-[10px] text-gray-400 italic">Lâmpada acesa = 1 (soma o valor). Apagada = 0.</p>
    </div>
  `;
}

function toggleBulbSwitch(bitValue) {
  widgetState.binaryBits[bitValue] = !widgetState.binaryBits[bitValue];
  const card = document.getElementById(`bulb-switch-${bitValue}`);
  if (!card) return;

  const isOn = widgetState.binaryBits[bitValue];
  card.classList.toggle('is-on', isOn);
  card.querySelector('.state').textContent = isOn ? '1' : '0';

  let sum = 0;
  let code = '';
  widgetState.binaryValues.forEach(b => {
    const active = widgetState.binaryBits[b];
    if (active) sum += b;
    code += active ? '1' : '0';
  });

  const sumEl = document.getElementById('binary-live-sum');
  const codeEl = document.getElementById('binary-live-code');
  const msgEl = document.getElementById('binary-goal-msg');
  if (sumEl) sumEl.textContent = sum;
  if (codeEl) codeEl.textContent = code;

  if (widgetState.binaryTarget !== null && sum === widgetState.binaryTarget) {
    safeSound('correct');
    if (msgEl) {
      msgEl.textContent = `✓ ISSO! ${code} em binário é exatamente ${sum}!`;
      msgEl.className = 'text-[11px] text-emerald-400 font-bold';
    }
  } else {
    safeSound(isOn ? 'correct' : 'wrong');
    if (msgEl && widgetState.binaryTarget !== null) {
      msgEl.textContent = `Soma atual: ${sum}. Tente chegar em ${widgetState.binaryTarget}!`;
      msgEl.className = 'text-[10px] text-gray-400 italic';
    }
  }
}

function renderAsciiLabWidget() {
  return `
    <div class="lab-box-dark text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-700 pb-2">
        <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
          <i class="fa-solid fa-table mr-1"></i> TRADUTOR ASCII
        </span>
        <span class="text-[10px] text-gray-400 font-mono">8 BITS</span>
      </div>
      <p class="text-xs text-gray-300">Digite <strong>uma letra</strong> ou toque nos atalhos para ver como o computador enxerga:</p>
      <div class="flex justify-center gap-2 items-center">
        <input id="ascii-char" type="text" maxlength="1" value="A" oninput="updateAsciiLab(this.value)" class="w-12 h-12 rounded-xl bg-white text-[#4c4e80] font-heading font-black text-2xl text-center outline-none">
        <div class="flex gap-1">
          ${['A', 'B', 'C', 'P', 'a'].map(ch => `
            <button type="button" onclick="document.getElementById('ascii-char').value='${ch}'; updateAsciiLab('${ch}')" class="w-8 h-8 rounded-lg bg-gray-700 hover:bg-[#fbd45c] hover:text-black font-mono font-bold text-xs text-white">${ch}</button>
          `).join('')}
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div class="p-2.5 rounded-xl bg-black/50 border border-gray-700">
          <span class="text-[9px] text-gray-400 font-heading block">DECIMAL ASCII</span>
          <span id="ascii-dec" class="font-mono font-black text-lg text-[#fbd45c]">65</span>
        </div>
        <div class="p-2.5 rounded-xl bg-black/50 border border-gray-700">
          <span class="text-[9px] text-gray-400 font-heading block">BINÁRIO</span>
          <span id="ascii-bin" class="font-mono font-black text-sm text-emerald-400">01000001</span>
        </div>
      </div>
    </div>
  `;
}

function updateAsciiLab(ch) {
  if (!ch) return;
  const code = ch.charCodeAt(0);
  document.getElementById('ascii-dec').textContent = code;
  document.getElementById('ascii-bin').textContent = code.toString(2).padStart(8, '0');
  safeSound('correct');
}

function renderRobotMazeWidget(config = {}, challenge = false) {
  // O desafio usa um tabuleiro diferente do exemplo da pílula.
  const pillLayout = { start:[4,0], goal:[0,4], walls:[[1,1],[2,1],[3,1],[1,3],[2,3]] };
  const challengeLayouts = {
    sequencer: { start:[4,0], goal:[0,4], walls:[[1,0],[1,1],[2,3],[3,3],[3,4]] },
    loop: { start:[4,4], goal:[1,0], walls:[[3,3],[2,3],[1,3],[3,1],[2,1]] }
  };
  const layout = challenge
    ? (challengeLayouts[config.challengeLayout] || { start:[4,0], goal:[0,4], walls:[[0,1],[1,1],[2,1],[3,3],[2,3]] })
    : pillLayout;
  const start = config.start || layout.start;
  const goal = config.goal || layout.goal;
  const walls = config.walls || layout.walls;
  const id = challenge ? 'ch-robot' : 'pill-robot';
  const title = config.loopMode ? 'MISSÃO COM LOOP' : 'LABIRINTO DO ROBÔ';
  const buttons = [['up','↑ Cima'],['left','← Esquerda'],['right','Direita →'],['down','↓ Baixo']];
  const state = { robotQueue: [], row:start[0], col:start[1], runToken:0, running:false };
  if (challenge) widgetState.challenge.robot = state;
  else widgetState.robotMaze = state;
  const maze = `<div id="${id}-maze" data-start="${start.join(',')}" data-goal="${goal.join(',')}" data-walls="${walls.map(w=>w.join(',')).join(';')}" class="grid grid-cols-5 gap-1 mx-auto max-w-[250px] p-2 rounded-xl ${challenge?'bg-[#f9edf2] border-2 border-[#e1345e]':'bg-[#e9e5f3] border border-[#c9c3df]'}">${Array.from({length:25},(_,i)=>{
    const r=Math.floor(i/5), c=i%5, wall=walls.some(([wr,wc])=>wr===r&&wc===c), isStart=r===start[0]&&c===start[1], isGoal=r===goal[0]&&c===goal[1];
    return `<div data-cell="${r}-${c}" class="aspect-square rounded-md flex items-center justify-center text-base ${wall?'bg-[#4c4e80]':challenge?'bg-white':'bg-white'} ${isStart?'ring-2 ring-[#e1345e]':''} ${isGoal?'ring-2 ring-[#f0bd3d]':''}">${isStart?'<i class="fa-solid fa-robot text-[#4c4e80]"></i>':isGoal?'<i class="fa-solid fa-gem text-[#e1345e]"></i>':wall?'<i class="fa-solid fa-cube text-white/20 text-[9px]"></i>':' '}</div>`;
  }).join('')}</div>`;
  const commandButtons=buttons.map(([key,label])=>`<button type="button" onclick="robotMazeAdd('${key}', ${challenge})" class="py-2 px-2 rounded-lg bg-white border border-[#d9d5e7] text-[#4c4e80] text-[11px] font-bold">${label}</button>`).join('');
  return `<div class="lab-box text-center space-y-3">
    <div class="flex items-center justify-between border-b border-gray-200 pb-2"><span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider"><i class="fa-solid fa-robot mr-1"></i>${title}</span><span class="text-[10px] text-gray-400 font-bold">${config.loopMode?'REPETIÇÃO':'SEQUÊNCIA'}</span></div>
    <p class="text-xs text-gray-600">${challenge ? (config.loopMode?'Desafio: monte um caminho novo usando repetições. Observe cada movimento até chegar à saída.':'Desafio: este labirinto é diferente do exemplo. Programe o robô para alcançar o cristal.') : (config.loopMode?'Observe como repetir comandos ajuda o robô a percorrer o caminho.':'Experimente os comandos e observe como cada um move o robô.')}</p>
    ${maze}
    ${config.loopMode?`<div class="rounded-lg bg-[#fff5d8] border border-[#f0d78a] p-2 text-[11px] text-[#77551a] font-bold">Use os blocos de repetição para adicionar vários movimentos de uma vez.</div>`:''}
    <div class="grid grid-cols-2 gap-2">${commandButtons}</div>
    ${config.loopMode?`<div class="grid grid-cols-2 gap-2"><button type="button" onclick="robotMazeRepeat('up',2,${challenge})" class="py-2 rounded-lg bg-[#fff5d8] border border-[#f0d78a] text-[10px] font-bold text-[#77551a]">Repetir ↑ 2 vezes</button><button type="button" onclick="robotMazeRepeat('left',2,${challenge})" class="py-2 rounded-lg bg-[#fff5d8] border border-[#f0d78a] text-[10px] font-bold text-[#77551a]">Repetir ← 2 vezes</button></div>`:''}
    <div id="${id}-queue" class="min-h-[36px] p-2 rounded-lg border-2 border-dashed border-[#4c4e80] bg-white text-left text-[11px] text-gray-500">Seus comandos aparecerão aqui...</div>
    <div class="grid grid-cols-2 gap-2"><button type="button" onclick="robotMazeReset(${challenge})" class="py-2 rounded-lg bg-gray-200 text-gray-700 text-[10px] font-bold"><i class="fa-solid fa-rotate-left"></i> Limpar</button><button type="button" onclick="robotMazeRun(${challenge})" class="py-2 rounded-lg bg-[#4c4e80] text-white text-[10px] font-bold"><i class="fa-solid fa-play"></i> Executar</button></div>
    <div id="${id}-feedback" class="text-[10px] font-bold text-gray-500" aria-live="polite"></div>
  </div>`;
}

function robotMazeAdd(direction, challenge=false) {
  const state = challenge ? widgetState.challenge.robot : widgetState.robotMaze;
  if (!state || state.running) return;
  state.robotQueue ||= [];
  state.robotQueue.push(direction);
  const labels = {up:'↑ Cima',down:'↓ Baixo',left:'← Esquerda',right:'→ Direita'};
  const id = challenge ? 'ch-robot-queue' : 'pill-robot-queue';
  const zone = document.getElementById(id);
  if (zone) zone.innerHTML = state.robotQueue.map((d,i)=>`<span class="inline-block mr-1 mb-1 px-2 py-1 rounded bg-purple-50 text-[#4c4e80] font-bold">${i+1}. ${labels[d]}</span>`).join('');
}

function robotMazeRepeat(direction, count, challenge=false) {
  for (let i=0; i<count; i++) robotMazeAdd(direction, challenge);
}

function robotMazeReset(challenge=false) {
  const state = challenge ? widgetState.challenge.robot : widgetState.robotMaze;
  if (state) { state.runToken = (state.runToken || 0) + 1; state.running = false; state.robotQueue = []; }
  const id = challenge ? 'ch-robot' : 'pill-robot';
  const zone = document.getElementById(`${id}-queue`); if (zone) zone.textContent='Seus comandos aparecerão aqui...';
  const fb=document.getElementById(`${id}-feedback`); if(fb) { fb.textContent=''; fb.className='text-[10px] font-bold text-gray-500'; }
  const maze=document.getElementById(`${id}-maze`); if(!maze)return;
  const start=maze.dataset.start.split(',').map(Number), goal=maze.dataset.goal.split(',').map(Number);
  maze.querySelectorAll('[data-cell]').forEach(cell=>{const [r,c]=cell.dataset.cell.split('-').map(Number); if(r===start[0]&&c===start[1])cell.innerHTML='<i class="fa-solid fa-robot text-[#4c4e80]"></i>'; else if(r===goal[0]&&c===goal[1])cell.innerHTML='<i class="fa-solid fa-gem text-[#e1345e]"></i>'; else if(!maze.dataset.walls.split(';').includes(`${r},${c}`))cell.textContent='';});
}

async function robotMazeRun(challenge=false) {
  const state=challenge?widgetState.challenge.robot:widgetState.robotMaze;
  const mazeId=challenge?'ch-robot-maze':'pill-robot-maze';
  const maze=document.getElementById(mazeId); if(!state||!maze||state.running)return;
  const start=maze.dataset.start.split(',').map(Number), goal=maze.dataset.goal.split(',').map(Number);
  const walls=new Set(maze.dataset.walls.split(';').filter(Boolean));
  const token=state.runToken=(state.runToken||0)+1;
  state.running=true;
  let r=start[0],c=start[1],hitWall=false;
  const delta={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]};
  const fb=document.getElementById(challenge?'ch-robot-feedback':'pill-robot-feedback');
  const drawPosition=()=>{
    maze.querySelectorAll('[data-cell]').forEach(cell=>{const [cr,cc]=cell.dataset.cell.split('-').map(Number); if(cr===start[0]&&cc===start[1])cell.innerHTML=''; else if(cr===goal[0]&&cc===goal[1])cell.innerHTML='<i class="fa-solid fa-gem text-[#e1345e]"></i>'; else if(!walls.has(`${cr},${cc}`))cell.textContent='';});
    const pos=maze.querySelector(`[data-cell="${r}-${c}"]`); if(pos)pos.innerHTML='<i class="fa-solid fa-robot text-[#4c4e80] text-lg"></i>';
  };
  drawPosition();
  for (const d of (state.robotQueue||[])) {
    if (state.runToken!==token) return;
    const [dr,dc]=delta[d]||[0,0], nr=r+dr, nc=c+dc;
    await new Promise(resolve=>setTimeout(resolve,350));
    if (state.runToken!==token) return;
    if(nr<0||nr>4||nc<0||nc>4||walls.has(`${nr},${nc}`)){hitWall=true;break;}
    r=nr;c=nc;state.row=r;state.col=c;drawPosition();
  }
  if (state.runToken!==token) return;
  state.running=false;
  const reached=!hitWall&&r===goal[0]&&c===goal[1];
  if(fb){fb.textContent=hitWall?'Opa! O robô encontrou uma parede. Clique em Limpar e tente outro caminho.':reached?'Você chegou ao cristal! Caminho concluído.': 'O robô ainda não chegou ao cristal. Experimente outros comandos.';fb.className=`text-[10px] font-bold ${reached?'text-emerald-700':'text-gray-500'}`;}
  if(challenge)handleInteractiveChallengeResult(reached);
}

function renderAlgorithmSequencerWidget(config = {}) {
  widgetState.algoQueue = [];
  const taskName = config.taskName || 'escovar os dentes';
  widgetState.algoStepsData = config.steps || [
    { id: 's2', text: 'Escovar por 2 minutos', order: 2 },
    { id: 's3', text: 'Enxaguar a boca com água', order: 3 },
    { id: 's1', text: 'Passar pasta na escova', order: 1 }
  ];

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-list-check mr-1"></i> ${escapeHtml(config.title || 'SEQUENCIADOR DO ROBÔ')}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">ALGORITMO</span>
      </div>
      <p class="text-xs text-gray-600">Toque na ordem certa para ensinar o robô a <strong>${escapeHtml(taskName)}</strong>:</p>
      <div id="algo-queue-zone" class="p-2.5 bg-white rounded-xl border-2 border-dashed border-[#4c4e80] min-h-[48px] space-y-1 text-xs font-bold text-[#4c4e80] text-left">
        <span class="text-gray-400 font-normal italic text-[11px]">Toque nos blocos abaixo...</span>
      </div>
      <div class="space-y-1.5">
        ${widgetState.algoStepsData.map((s, idx) => `
          <button type="button" id="algo-btn-${idx}" onclick="addAlgoStepByIdx(${idx})" class="w-full py-2 px-3 rounded-xl bg-gray-100 hover:bg-purple-50 text-xs font-bold text-gray-700 text-left border flex items-center justify-between">
            <span class="flex items-center gap-2">${config.flowchart ? renderFlowchartShape(s.text, true) : escapeHtml(s.text)}</span>
            <i class="fa-solid fa-plus text-xs text-gray-400"></i>
          </button>
        `).join('')}
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="resetAlgoQueue()" class="py-2 rounded-xl bg-gray-200 text-gray-700 font-heading font-bold text-[10px]">
          <i class="fa-solid fa-rotate-left"></i> Limpar
        </button>
        <button type="button" onclick="testAlgoQueue()" class="py-2 btn-3d btn-3d-roxo text-[10px]">
          <i class="fa-solid fa-play"></i> Executar
        </button>
      </div>
      <div id="algo-feedback" class="text-[10px] font-bold text-gray-500"></div>
    </div>
  `;
}

function addAlgoStepByIdx(idx) {
  const step = widgetState.algoStepsData[idx];
  if (!step || widgetState.algoQueue.some(s => s.id === step.id)) return;
  widgetState.algoQueue.push(step);
  safeSound('correct');
  document.getElementById(`algo-btn-${idx}`)?.classList.add('opacity-40');
  const zone = document.getElementById('algo-queue-zone');
  if (zone) {
    zone.innerHTML = widgetState.algoQueue.map((s, i) => `
      <div class="p-1.5 px-2.5 rounded-lg bg-purple-50 text-[#4c4e80] border border-purple-200 text-[11px]">
        ${i + 1}º → ${config.flowchart ? renderFlowchartShape(s.text, true) : escapeHtml(s.text)}
      </div>
    `).join('');
  }
}

function resetAlgoQueue() {
  widgetState.algoQueue = [];
  widgetState.algoStepsData.forEach((_, idx) => document.getElementById(`algo-btn-${idx}`)?.classList.remove('opacity-40'));
  const zone = document.getElementById('algo-queue-zone');
  const fb = document.getElementById('algo-feedback');
  if (zone) zone.innerHTML = '<span class="text-gray-400 font-normal italic text-[11px]">Toque nos blocos abaixo...</span>';
  if (fb) fb.textContent = '';
}

function testAlgoQueue() {
  const fb = document.getElementById('algo-feedback');
  if (widgetState.algoQueue.length < widgetState.algoStepsData.length) {
    if (fb) { fb.textContent = 'Coloque todos os passos antes de executar!'; fb.className = 'text-[10px] font-bold text-amber-700'; }
    return;
  }
  const isCorrect = widgetState.algoQueue.every((s, idx) => s.order === idx + 1);
  if (isCorrect) {
    safeSound('correct');
    if (fb) { fb.textContent = '✓ PERFEITO! O robô executou sem nenhum bug!'; fb.className = 'text-[11px] font-bold text-emerald-700'; }
  } else {
    safeSound('wrong');
    if (fb) { fb.textContent = '✗ BUG! A ordem está trocada — clique em Limpar e tente de novo!'; fb.className = 'text-[11px] font-bold text-rose-700'; }
  }
}

function renderLogicGatesWidget(config = {}) {
  widgetState.gateA = false;
  widgetState.gateB = false;
  widgetState.gateMode = config.mode || 'AND';
  const labelA = config.labelA || 'Chave de Ouro';
  const labelB = config.labelB || 'Nível 5+';
  const actionText = config.actionText || 'ABRIR PORTA';
  widgetState.gateConfig = { labelA, labelB, actionText };

  return `
    <div class="lab-box-dark text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-700 pb-2">
        <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
          <i class="fa-solid fa-code-branch mr-1"></i> ${escapeHtml(config.title || 'SIMULADOR LÓGICO')}
        </span>
        <div class="flex gap-1">
          <button type="button" onclick="setGateMode('AND')" id="gate-mode-and" class="px-2 py-0.5 rounded text-[9px] font-heading font-black ${widgetState.gateMode === 'AND' ? 'bg-[#fbd45c] text-black' : 'bg-gray-700 text-gray-300'}">E</button>
          <button type="button" onclick="setGateMode('OR')" id="gate-mode-or" class="px-2 py-0.5 rounded text-[9px] font-heading font-black ${widgetState.gateMode === 'OR' ? 'bg-[#fbd45c] text-black' : 'bg-gray-700 text-gray-300'}">OU</button>
        </div>
      </div>
      <p class="text-[11px] text-gray-300 font-mono" id="gate-formula">
        SE (${escapeHtml(labelA)} <strong>${widgetState.gateMode === 'AND' ? 'E' : 'OU'}</strong> ${escapeHtml(labelB)}) → ${escapeHtml(actionText)}
      </p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" id="gate-btn-a" onclick="toggleGate('A')" class="p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300">
          ${escapeHtml(labelA)}: <span class="text-rose-400">FALSO</span>
        </button>
        <button type="button" id="gate-btn-b" onclick="toggleGate('B')" class="p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300">
          ${escapeHtml(labelB)}: <span class="text-rose-400">FALSO</span>
        </button>
      </div>
      <div id="gate-door" class="p-3 rounded-xl bg-rose-900/50 border-2 border-rose-500 font-heading font-black text-xs text-rose-200">
        <i class="fa-solid fa-lock mr-1"></i> BLOQUEADO (Condição Falsa)
      </div>
    </div>
  `;
}

function setGateMode(mode) {
  widgetState.gateMode = mode;
  document.getElementById('gate-mode-and').className = `px-2 py-0.5 rounded text-[9px] font-heading font-black ${mode === 'AND' ? 'bg-[#fbd45c] text-black' : 'bg-gray-700 text-gray-300'}`;
  document.getElementById('gate-mode-or').className = `px-2 py-0.5 rounded text-[9px] font-heading font-black ${mode === 'OR' ? 'bg-[#fbd45c] text-black' : 'bg-gray-700 text-gray-300'}`;
  const { labelA, labelB, actionText } = widgetState.gateConfig;
  document.getElementById('gate-formula').innerHTML = `SE (${escapeHtml(labelA)} <strong>${mode === 'AND' ? 'E' : 'OU'}</strong> ${escapeHtml(labelB)}) → ${escapeHtml(actionText)}`;
  updateGateDoor();
}

function toggleGate(which) {
  if (which === 'A') widgetState.gateA = !widgetState.gateA;
  else widgetState.gateB = !widgetState.gateB;
  const val = which === 'A' ? widgetState.gateA : widgetState.gateB;
  const label = which === 'A' ? widgetState.gateConfig.labelA : widgetState.gateConfig.labelB;
  const btn = document.getElementById(`gate-btn-${which.toLowerCase()}`);
  if (btn) {
    btn.className = val
      ? 'p-2.5 rounded-xl bg-emerald-900/50 border-2 border-emerald-400 text-xs font-bold text-white'
      : 'p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300';
    btn.innerHTML = `${escapeHtml(label)}: <span class="${val ? 'text-emerald-300' : 'text-rose-400'}">${val ? 'VERDADEIRO' : 'FALSO'}</span>`;
  }
  updateGateDoor();
}

function updateGateDoor() {
  const open = widgetState.gateMode === 'AND' ? (widgetState.gateA && widgetState.gateB) : (widgetState.gateA || widgetState.gateB);
  const door = document.getElementById('gate-door');
  if (door) {
    door.className = open
      ? 'p-3 rounded-xl bg-emerald-900/60 border-2 border-emerald-400 font-heading font-black text-xs text-emerald-200'
      : 'p-3 rounded-xl bg-rose-900/50 border-2 border-rose-500 font-heading font-black text-xs text-rose-200';
    door.innerHTML = open
      ? '<i class="fa-solid fa-lock-open mr-1"></i> LIBERADO! (Condição Verdadeira)'
      : '<i class="fa-solid fa-lock mr-1"></i> BLOQUEADO (Condição Falsa)';
    safeSound(open ? 'correct' : 'wrong');
  }
}

function renderVariableBoxWidget(config = {}) {
  widgetState.varValue = 0;
  const varName = config.varName || 'pontos';
  widgetState.varConfig = { varName };

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-box-open mr-1"></i> CAIXA DE MEMÓRIA (VARIÁVEL)
        </span>
        <span class="text-[10px] font-mono font-bold text-[#e1345e]">let ${escapeHtml(varName)}</span>
      </div>
      <div class="max-w-[180px] mx-auto p-4 rounded-2xl bg-[#4c4e80] border-4 border-[#fbd45c] shadow-lg">
        <span class="text-[9px] font-mono uppercase text-[#fbd45c] tracking-widest block">ETIQUETA: ${escapeHtml(varName)}</span>
        <span id="var-live-val" class="font-mono font-black text-4xl text-white block mt-1">0</span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button type="button" onclick="mutateVarBox('reset')" class="code-chip text-[10px]">= 0</button>
        <button type="button" onclick="mutateVarBox('add1')" class="code-chip text-[10px]">+ 1</button>
        <button type="button" onclick="mutateVarBox('add10')" class="code-chip text-[10px]">+ 10</button>
      </div>
      <p id="var-code-line" class="font-mono text-[10px] text-gray-600 bg-white p-2 rounded-lg border">${escapeHtml(varName)} = 0;</p>
    </div>
  `;
}

function mutateVarBox(op) {
  if (op === 'reset') widgetState.varValue = 0;
  else if (op === 'add1') widgetState.varValue += 1;
  else if (op === 'add10') widgetState.varValue += 10;
  document.getElementById('var-live-val').textContent = widgetState.varValue;
  const n = widgetState.varConfig.varName;
  document.getElementById('var-code-line').textContent = op === 'reset'
    ? `${n} = 0; // zerou a caixa!`
    : `${n} = ${n} + ${op === 'add1' ? 1 : 10}; // agora vale ${widgetState.varValue}`;
  safeSound('correct');
}

function renderArrayLabWidget() {
  widgetState.arrayItems = ['Girassol', 'Chave'];
  widgetState.arrayOptions = ['Escudo', 'Estrela', 'Gema'];
  widgetState.arrayLastAction = 'A mochila começa com dois itens. Experimente adicionar ou retirar o último.';

  return `
    <div class="lab-box text-center space-y-3">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider"><i class="fa-solid fa-layer-group mr-1"></i> MOCHILA (ARRAY)</span>
        <span id="arr-len" class="text-[10px] font-mono font-bold text-[#e1345e]">length: 2</span>
      </div>
      <p class="text-[11px] text-gray-600">Um array é uma lista em ordem. <strong>push()</strong> coloca um item no final; <strong>pop()</strong> tira o último item.</p>
      <div id="arr-slots" class="space-y-1.5 text-left">${widgetState.arrayItems.map((it, idx) => `<div class="p-2 px-3 rounded-xl bg-white border border-purple-200 flex items-center justify-between text-xs font-bold"><span class="font-mono text-[#e1345e]">mochila[${idx}]</span><span class="text-[#4c4e80]">${escapeHtml(it)}</span></div>`).join('')}</div>
      <div class="rounded-xl bg-purple-50 border border-purple-100 p-2 text-left"><p class="text-[10px] font-bold text-[#4c4e80] mb-1">O QUE ACONTECEU?</p><p id="arr-action-feedback" class="text-[11px] text-gray-600">${widgetState.arrayLastAction}</p></div>
      <div class="space-y-1"><p class="text-[10px] font-bold text-gray-500">ADICIONE UM ITEM</p><div class="flex flex-wrap gap-1.5 justify-center">${widgetState.arrayOptions.map((item, i) => `<button type="button" onclick="pushArrayItem(${i})" class="code-chip text-[10px]">+ push(${escapeHtml(item)})</button>`).join('')}</div></div>
      <button type="button" onclick="popArrayItem()" class="px-3 py-2 rounded-lg bg-rose-100 text-rose-700 border border-rose-300 font-mono font-bold text-xs">pop() · retirar último item</button>
    </div>
  `;
}

function _syncArrayView() {
  const slots = document.getElementById('arr-slots');
  const len = document.getElementById('arr-len');
  if (!slots || !len) return;
  len.textContent = `length: ${widgetState.arrayItems.length}`;
  slots.innerHTML = widgetState.arrayItems.length === 0
    ? '<p class="text-[11px] text-gray-400 italic text-center py-2">Mochila vazia [ ]</p>'
    : widgetState.arrayItems.map((it, idx) => `
        <div class="p-2 px-3 rounded-xl bg-white border border-purple-200 flex items-center justify-between text-xs font-bold"><span class="font-mono text-[#e1345e]">mochila[${idx}]</span><span class="text-[#4c4e80]">${escapeHtml(it)}</span></div>
      `).join('');
  const feedback = document.getElementById('arr-action-feedback');
  if (feedback) feedback.textContent = widgetState.arrayLastAction || '';
}

function pushArrayItem(optIdx) {
  if (widgetState.arrayItems.length >= 5) {
    widgetState.arrayLastAction = 'A mochila atingiu o limite de 5 itens. Use pop() para retirar um antes de adicionar outro.';
  } else {
    const item = widgetState.arrayOptions[optIdx];
    widgetState.arrayItems.push(item);
    widgetState.arrayLastAction = `push() adicionou “${item}” ao final da lista. Agora o último item está no índice ${widgetState.arrayItems.length - 1}.`;
    safeSound('correct');
  }
  _syncArrayView();
}

function popArrayItem() {
  if (widgetState.arrayItems.length === 0) {
    widgetState.arrayLastAction = 'A mochila já está vazia. Não há item para retirar.';
  } else {
    const removed = widgetState.arrayItems.pop();
    widgetState.arrayLastAction = `pop() retirou “${removed}”, que era o último item da lista. O tamanho agora é ${widgetState.arrayItems.length}.`;
    safeSound('correct');
  }
  _syncArrayView();
}

function renderCodeBugHunterWidget(config = {}) {
  const lines = config.lines || [
    { code: 'let pontos = 0;', isBug: false },
    { code: 'pontos = pontos + 1;', isBug: false },
    { code: 'se pontos = 10 entao vencer();', isBug: true, fixed: 'se (pontos == 10) entao vencer();', note: '✓ Um "=" guarda valor; dois "==" comparam valores!' }
  ];
  widgetState.codeBugLines = lines;

  return `
    <div class="lab-box-dark text-left space-y-3">
      <div class="flex items-center justify-between border-b border-gray-700 pb-2">
        <span class="text-[10px] font-heading font-black text-[#fbd45c] uppercase tracking-wider">
          <i class="fa-solid fa-bug-slash mr-1"></i> CAÇA AO BUG NO CÓDIGO
        </span>
        <span class="text-[10px] text-gray-400 font-mono">DEBUG</span>
      </div>
      <p class="text-[11px] text-gray-300">Toque na <strong>linha com bug</strong> para consertar:</p>
      <div class="space-y-1.5 font-mono text-[11px]">
        ${lines.map((l, i) => `
          <button type="button" id="cbug-${i}" onclick="checkCodeBugLine(${i})" class="w-full text-left p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 flex gap-2">
            <span class="text-gray-500 select-none">${i + 1}</span>
            <span>${escapeHtml(l.code)}</span>
          </button>
        `).join('')}
      </div>
      <p id="cbug-feedback" class="text-[10px] text-gray-400 font-bold text-center">Inspecione cada linha com atenção!</p>
    </div>
  `;
}

function checkCodeBugLine(idx) {
  const line = widgetState.codeBugLines?.[idx];
  const btn = document.getElementById(`cbug-${idx}`);
  const fb = document.getElementById('cbug-feedback');
  if (!line || !btn || !fb) return;

  if (line.isBug) {
    safeSound('correct');
    btn.className = 'w-full text-left p-2 rounded-lg bg-emerald-900/60 text-emerald-200 border border-emerald-400 flex gap-2';
    btn.innerHTML = `<span class="text-emerald-400">${idx + 1}</span><span>${escapeHtml(line.fixed)}</span>`;
    fb.textContent = line.note || '✓ Bug encontrado e corrigido!';
    fb.className = 'text-[10px] text-emerald-400 font-bold text-center';
  } else {
    safeSound('wrong');
    btn.className = 'w-full text-left p-2 rounded-lg bg-rose-900/40 text-rose-200 border border-rose-500 flex gap-2';
    fb.textContent = 'Essa linha está certinha! Procure o erro em outra linha.';
    fb.className = 'text-[10px] text-rose-300 font-bold text-center';
  }
}

function renderWebTrioWidget(config = {}) {
  widgetState.webLayers = { html: true, css: false, js: false };
  widgetState.webClicks = 0;

  const siteTitle = config.siteTitle || 'Oi, mundo!';
  const siteDesc = config.siteDesc || 'Esse é o meu site.';
  const btnLabel = config.buttonLabel || 'Curtir';
  widgetState.currentConfig.webBtnLabel = btnLabel;

  return `
    <div class="lab-box space-y-3 text-center">
      <div class="flex items-center justify-between border-b border-gray-200 pb-2">
        <span class="text-[10px] font-heading font-black text-[#4c4e80] uppercase tracking-wider">
          <i class="fa-solid fa-code mr-1"></i> ${escapeHtml(config.title || 'MINI-LABORATÓRIO WEB')}
        </span>
        <span class="text-[10px] text-gray-400 font-bold">AO VIVO</span>
      </div>
      <div class="flex justify-center gap-2">
        <button type="button" id="layer-html" onclick="toggleWebLayer('html')" class="px-3 py-1.5 rounded-full text-[10px] font-heading font-black bg-[#4c4e80] text-[#fbd45c]">✓ HTML</button>
        <button type="button" id="layer-css" onclick="toggleWebLayer('css')" class="px-3 py-1.5 rounded-full text-[10px] font-heading font-black bg-gray-200 text-gray-600">+ CSS</button>
        <button type="button" id="layer-js" onclick="toggleWebLayer('js')" class="px-3 py-1.5 rounded-full text-[10px] font-heading font-black bg-gray-200 text-gray-600">+ JS</button>
      </div>
      <div id="web-preview-box" class="p-4 border-2 border-gray-300 bg-white text-left transition-all duration-300">
        <h4 id="web-preview-title" class="text-sm font-serif text-black">${escapeHtml(siteTitle)}</h4>
        <p id="web-preview-desc" class="text-xs font-serif text-black my-1">${escapeHtml(siteDesc)}</p>
        <button type="button" id="web-preview-btn" onclick="clickWebPreviewBtn()" class="border border-black px-2 py-0.5 text-xs bg-gray-100 text-black">
          ${escapeHtml(btnLabel)} (0)
        </button>
      </div>
      <p id="web-layer-note" class="text-[10px] font-bold text-gray-500">Só HTML: é apenas o esqueleto sem cor nem ação!</p>
    </div>
  `;
}

function toggleWebLayer(layer) {
  if (layer === 'html') return;
  widgetState.webLayers[layer] = !widgetState.webLayers[layer];
  const { css, js } = widgetState.webLayers;

  document.getElementById('layer-css').className = `px-3 py-1.5 rounded-full text-[10px] font-heading font-black ${css ? 'bg-[#e1345e] text-white' : 'bg-gray-200 text-gray-600'}`;
  document.getElementById('layer-js').className = `px-3 py-1.5 rounded-full text-[10px] font-heading font-black ${js ? 'bg-[#fbd45c] text-black' : 'bg-gray-200 text-gray-600'}`;

  const box = document.getElementById('web-preview-box');
  const title = document.getElementById('web-preview-title');
  const desc = document.getElementById('web-preview-desc');
  const btn = document.getElementById('web-preview-btn');
  const note = document.getElementById('web-layer-note');

  if (css) {
    box.className = 'p-4 rounded-2xl border-2 border-[#fbd45c] bg-[#4c4e80] text-center transition-all duration-300 shadow-md';
    title.className = 'text-base font-heading font-black text-[#fbd45c]';
    desc.className = 'text-xs text-white/90 my-1.5';
    btn.className = 'px-4 py-1.5 rounded-full bg-[#e1345e] text-white font-heading font-black text-xs shadow';
  } else {
    box.className = 'p-4 border-2 border-gray-300 bg-white text-left transition-all duration-300';
    title.className = 'text-sm font-serif text-black';
    desc.className = 'text-xs font-serif text-black my-1';
    btn.className = 'border border-black px-2 py-0.5 text-xs bg-gray-100 text-black';
  }

  note.textContent = css && js
    ? `✓ Trio completo! Toque em "${widgetState.currentConfig.webBtnLabel || 'Curtir'}" para ver o JS em ação!`
    : css ? 'CSS ligado: ganhou cor e estilo! Ligue o JS para dar ação.'
    : js ? 'JS ligado: toque no botão! Agora ligue o CSS para deixar lindo.'
    : 'Só HTML: é apenas o esqueleto sem cor nem ação!';
  safeSound('correct');
}

function clickWebPreviewBtn() {
  if (!widgetState.webLayers.js) {
    const note = document.getElementById('web-layer-note');
    if (note) note.textContent = '⚠ Sem JavaScript ligado, o botão não faz nada!';
    safeSound('wrong');
    return;
  }
  widgetState.webClicks++;
  document.getElementById('web-preview-btn').textContent = `${widgetState.currentConfig.webBtnLabel || 'Curtir'} (${widgetState.webClicks})`;
  safeSound('correct');
}

// ==========================================================================
// 13. MOTOR DE DESAFIOS INTERATIVOS AVALIADOS (ETAPA 2 — MÃO NA MASSA!)
// ==========================================================================
function renderGradedChallenge(lvl) {
  const ch = lvl.challenge || {};
  const type = ch.challengeType || 'choice';
  const cfg = ch.challengeConfig || {};
  widgetState.challenge = {
    type,
    config: cfg,
    selectedIndex: null,
    binaryBits: {},
    promptIndices: [],
    algoQueue: [],
    phishingFound: new Set(),
    uiFixed: new Set(),
    iconMatched: new Set(),
    iconSelected: null,
    gateA: false,
    gateB: false,
    varValue: cfg.startVal ?? 0,
    arrayItems: [...(cfg.initial || ['Girassol'])],
    arrayLastAction: 'A mochila começa com os itens indicados. Você pode adicionar ou retirar o último.',
    passwordScore: 0,
    cipherShift: 1
  };

  const goalHtml = `<div class="challenge-goal-box"><i class="fa-solid fa-bullseye mr-1 text-[#e1345e]"></i> ${escapeHtml(ch.instruction || ch.q || '')}</div>`;

  // Chefe Supremo de Segurança: simulação defensiva de resposta a um incidente.
  if (type === 'security_incident_command') {
    resetSecuritySupremeState();
    return renderSecuritySupremeStage();
  }

  // Chefe Supremo de Programação: montar e executar um jogo com blocos lógicos.
  if (type === 'game_builder_supreme') {
    programmingBossQueue = [];
    programmingBossRun = false;
    const blocks = cfg.blocks || [];
    return `
      ${goalHtml}
      <div class="lab-box space-y-3 text-left">
        <div class="flex items-center justify-between gap-2">
          <strong class="text-xs text-[#4c4e80]">${escapeHtml(cfg.title || 'ESTÚDIO DE JOGOS')}</strong>
          <span class="text-[9px] rounded-full bg-[#fadaa3] px-2 py-1 font-bold">SCRATCH LAB</span>
        </div>        
        <div class="space-y-1">
          <div class="flex items-center justify-between"><strong class="text-[10px] text-[#4c4e80]">1. ESCOLHA OS BLOCOS</strong><span class="text-[9px] text-gray-500">Toque para adicionar</span></div>
          <div class="grid grid-cols-1 gap-1.5">
            ${blocks.map((b,i)=>`<button type="button" id="prog-boss-pick-${i}" onclick="addProgrammingBossBlock('${escapeHtml(b.id)}')" class="w-full text-left p-2.5 rounded-xl border-2 bg-white flex items-center gap-2" style="border-left:6px solid ${escapeHtml(b.color || '#4c4e80')}"><span class="flex-1"><span class="block text-[8px] font-black tracking-wide text-gray-400">${escapeHtml(b.group)}</span><strong class="block text-[11px] text-[#262324]">${escapeHtml(b.label)}</strong></span><i class="fa-solid fa-plus text-[#4c4e80] text-xs"></i></button>`).join('')}
          </div>
        </div>
        <div class="space-y-1">
          <div class="flex items-center justify-between"><strong class="text-[10px] text-[#4c4e80]">2. SEU PROGRAMA</strong><span id="prog-boss-count" class="text-[9px] text-gray-500">0 blocos</span></div>
          <div id="prog-boss-code" class="min-h-[72px] rounded-xl border-2 border-dashed border-[#4c4e80] bg-white p-2 space-y-1"><p class="text-[10px] text-gray-400 italic text-center py-4">Adicione os blocos na ordem em que o jogo deve executar.</p></div>
        </div>
        <div class="rounded-2xl border-2 border-[#4c4e80] bg-[#eee6db] p-3">
          <div class="flex items-center justify-between text-[10px] font-bold text-[#4c4e80] mb-2"><span>PRÉVIA DO JOGO</span><span id="prog-boss-score">PONTOS: 0 / 3</span></div>
          <div id="prog-boss-stage" class="rounded-xl bg-white min-h-[112px] p-3 flex flex-col items-center justify-center gap-2">
            <div class="text-3xl" id="prog-boss-player">🎮</div>
            <div class="flex gap-3 text-xl" id="prog-boss-crystals"><span>💎</span><span>💎</span><span>💎</span></div>
            <p id="prog-boss-status" class="text-[10px] font-bold text-gray-500 text-center">Seu jogo ainda não começou. Monte os blocos e execute!</p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="resetProgrammingBoss()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-[10px]"><i class="fa-solid fa-rotate-left"></i> Limpar tudo</button>
          <button type="button" onclick="runProgrammingBoss()" class="py-2.5 btn-3d btn-3d-roxo text-[10px]"><i class="fa-solid fa-play"></i> Executar jogo</button>
        </div>
        <div id="prog-boss-feedback" class="text-[10px] font-bold text-center text-gray-500" aria-live="polite">Dica: comece pelo evento, prepare a variável, crie a repetição e programe a vitória.</div>
      </div>`;
  }

  // Mini-chefe de Dados: limpeza de uma base fictícia, com investigação de registros.
  if (type === 'data_cleaning_lab') {
    const records = cfg.records || [];
    dataCleaningExcluded = new Set();
    dataCleaningRecords = records;
    return `
      ${goalHtml}
      <div class="lab-box space-y-3 text-left">
        <div class="flex items-center justify-between gap-2"><strong class="text-xs text-[#4c4e80]">CENTRAL DE INVESTIGAÇÃO</strong><span class="text-[9px] rounded-full bg-[#fadaa3] px-2 py-1 font-bold">BASE FICTÍCIA</span></div>
        <p class="text-[11px] text-gray-600">Leia cada linha. Se encontrar uma repetição ou um campo vazio, toque nela para separar esse registro. Você pode mudar de ideia antes de concluir.</p>
        <div class="overflow-x-auto rounded-xl border bg-white">
          <table class="w-full text-[10px] text-left"><thead class="bg-[#4c4e80] text-white"><tr><th class="p-2">ID</th><th class="p-2">Nome</th><th class="p-2">Interesse</th><th class="p-2">Tempo</th></tr></thead>
          <tbody>${records.map((r,i)=>`<tr id="data-clean-row-${i}" class="border-t cursor-pointer" onclick="toggleDataCleaningRecord(${i})"><td class="p-2 font-mono">${escapeHtml(r.id)}</td><td class="p-2">${escapeHtml(r.name)}</td><td class="p-2">${escapeHtml(r.interest || '—')}</td><td class="p-2">${escapeHtml(r.hours)}</td></tr>`).join('')}</tbody></table>
        </div>
        <div class="rounded-xl bg-[#eee6db] p-3 space-y-1"><div class="flex justify-between text-[10px] font-bold"><span>REGISTROS SEPARADOS</span><span id="data-clean-count">0 de ${records.length}</span></div><div id="data-clean-status" class="text-[10px] text-gray-600">Nenhuma linha separada ainda.</div></div>
        <div class="grid grid-cols-2 gap-2"><button type="button" onclick="resetDataCleaning()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs">Recomeçar análise</button><button type="button" onclick="completeDataCleaning()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-broom"></i> Finalizar limpeza</button></div>
        <p class="text-[10px] text-gray-500 text-center">Dica: compare os IDs e confira se todas as informações necessárias foram preenchidas.</p>
      </div>`;
  }

  // Chefe Supremo de Dados: laboratório de visualização e narrativa com dados.
  if (type === 'data_story_builder') {
    dataStoryDataset = 'study'; dataStoryChart = 'bars';
    return `
      ${goalHtml}
      <div class="lab-box space-y-3 text-left">
        <div class="flex items-center justify-between gap-2"><strong class="text-xs text-[#4c4e80]">ESTÚDIO DE DATA STORYTELLING</strong><span class="text-[9px] rounded-full bg-[#fadaa3] px-2 py-1 font-bold">DADOS FICTÍCIOS</span></div>
        <p class="text-[11px] text-gray-600">Você recebeu três pequenas bases de dados. Escolha uma, decida como apresentar os números e escreva a descoberta que gostaria de compartilhar.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button type="button" onclick="selectDataStoryDataset('study')" id="data-story-set-study" class="p-2 rounded-xl border-2 text-[10px] font-bold">Tempo de estudo</button>
          <button type="button" onclick="selectDataStoryDataset('books')" id="data-story-set-books" class="p-2 rounded-xl border-2 text-[10px] font-bold">Livros lidos</button>
          <button type="button" onclick="selectDataStoryDataset('interests')" id="data-story-set-interests" class="p-2 rounded-xl border-2 text-[10px] font-bold">Interesses tech</button>
        </div>
        <div class="flex items-center justify-between gap-2"><strong class="text-[10px]">ESCOLHA A VISUALIZAÇÃO</strong><div class="flex gap-1"><button type="button" id="data-story-chart-bars" onclick="selectDataStoryChart('bars')" class="px-3 py-2 rounded-lg border text-[10px] font-bold">Barras</button><button type="button" id="data-story-chart-table" onclick="selectDataStoryChart('table')" class="px-3 py-2 rounded-lg border text-[10px] font-bold">Tabela</button></div></div>
        <section class="rounded-2xl border-2 border-[#4c4e80] bg-white p-3 space-y-2"><div class="flex items-center justify-between gap-2"><strong id="data-story-preview-title" class="text-xs text-[#4c4e80]">Tempo semanal de estudo</strong><span class="text-[9px] text-gray-400">Prévia</span></div><div id="data-story-chart" class="space-y-2"></div><p class="text-[9px] text-gray-400">Exemplo didático. Os valores não representam uma pesquisa real.</p></section>
        <label class="block text-xs font-bold">Dê um título à sua descoberta
          <input id="data-story-title" oninput="updateDataStoryTitle()" maxlength="100" placeholder="Ex.: Cada pessoa aprende em um ritmo" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal">
        </label>
        <label class="block text-xs font-bold">O que esses dados mostram? Conte a sua interpretação.
          <textarea id="data-story-insight" maxlength="350" rows="3" placeholder="Ex.: O grupo estudou tempos diferentes. Isso mostra que existem várias rotinas possíveis..." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
        </label>
        <div class="grid grid-cols-2 gap-2"><button type="button" onclick="resetDataStoryBuilder()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs">Recomeçar história</button><button type="button" id="data-story-publish-btn" onclick="completeDataStoryBuilder()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-medal"></i> Publicar descoberta</button></div>
        <div id="data-story-published-result" class="hidden rounded-2xl border-2 border-[#fadaa3] bg-[#fffaf0] p-3 text-center space-y-2"><div class="text-[#4c4e80] font-heading font-black text-sm"><i class="fa-solid fa-medal text-[#e1345e] mr-1"></i> Descoberta publicada!</div><p class="text-[10px] text-gray-600">Sua criação está pronta. Guarde uma imagem com o gráfico e a sua interpretação.</p><button type="button" onclick="exportDataStoryImage()" class="w-full py-2.5 rounded-xl border-2 border-[#4c4e80] bg-white text-[#4c4e80] font-bold text-xs"><i class="fa-solid fa-image mr-1"></i> Salvar descoberta como imagem</button></div>
      </div>`;
  }

  // Mini-chefe de Design: criação livre de uma tela, sem resposta certa ou errada.
  if (type === 'design_freeform') {
    const d = cfg.defaults || { background: '#eee6db', accent: '#4c4e80', text: '#262324' };
    return `
      ${goalHtml}
      <div class="lab-box space-y-3">
        <p class="text-[11px] text-gray-600 text-center">Personalize sua tela. As mudanças aparecem na prévia imediatamente!</p>
        <div id="design-boss-preview" class="rounded-2xl p-4 space-y-3 border-2 transition-colors" style="background:${d.background};color:${d.text};border-color:${d.accent}">
          <div class="flex items-center justify-between"><strong class="text-sm">Meu espaço</strong><span class="text-[10px]">☀</span></div>
          <div class="rounded-xl p-3" style="background:${d.accent};color:#ffffff"><div class="text-xs font-black">Olá, Amelia!</div><div class="text-[10px] opacity-90 mt-1">O que vamos criar hoje?</div></div>
          <div class="grid grid-cols-2 gap-2"><div class="rounded-lg p-2 border text-[10px]" style="border-color:${d.accent}">Meu projeto</div><div class="rounded-lg p-2 border text-[10px]" style="border-color:${d.accent}">Minha coleção</div></div>
          <button type="button" class="w-full rounded-xl py-2 text-xs font-black" style="background:${d.accent};color:white">COMEÇAR</button>
        </div>
        <div class="grid grid-cols-1 gap-2 text-left">
          <label class="flex items-center justify-between gap-3 text-xs font-bold">Cor do fundo <input aria-label="Cor do fundo" type="color" value="${d.background}" oninput="updateDesignBossColor('background', this.value)" class="w-12 h-9 rounded cursor-pointer"></label>
          <label class="flex items-center justify-between gap-3 text-xs font-bold">Cor de destaque <input aria-label="Cor de destaque" type="color" value="${d.accent}" oninput="updateDesignBossColor('accent', this.value)" class="w-12 h-9 rounded cursor-pointer"></label>
          <label class="flex items-center justify-between gap-3 text-xs font-bold">Cor dos textos <input aria-label="Cor dos textos" type="color" value="${d.text}" oninput="updateDesignBossColor('text', this.value)" class="w-12 h-9 rounded cursor-pointer"></label>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="resetDesignBoss()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button>
          <button type="button" onclick="completeDesignBoss()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-medal"></i> Concluir criação</button>
        </div>
        <p class="text-[10px] text-gray-500 text-center">Aqui vale experimentar: não existe uma combinação única correta.</p>
      </div>`;
  }


  // Chefe supremo de Design: editor livre, começa em branco e cada elemento é editável.
  if (type === 'design_supreme') {
    const d = cfg.defaults || { background: '#ffffff', accent: '#4c4e80', text: '#262324' };
    return `
      ${goalHtml}
      <div class="lab-box space-y-3">
        <p class="text-[11px] text-gray-600 text-center">Comece com uma tela vazia. Adicione os elementos que quiser, edite os textos e personalize cada detalhe.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <section class="space-y-2">
            <div class="flex items-center justify-between"><strong class="text-xs">SUA TELA</strong><span class="text-[10px] text-gray-500">Prévia</span></div>
            <div id="design-supreme-preview" class="rounded-2xl p-3 min-h-[280px] border-2 space-y-2" style="background:${d.background};color:${d.text};border-color:${d.accent}">
              <div id="design-supreme-components" class="space-y-2 min-h-[250px]"><p id="design-supreme-empty" class="text-center text-xs opacity-50 py-16">Sua criação começa aqui...</p></div>
            </div>
          </section>
          <section class="space-y-2">
            <strong class="text-xs">ADICIONAR COMPONENTES</strong>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="addDesignSupremeElement('title')" class="p-2 rounded-xl border bg-white text-xs font-bold">Título</button>
              <button type="button" onclick="addDesignSupremeElement('text')" class="p-2 rounded-xl border bg-white text-xs font-bold">Texto</button>
              <button type="button" onclick="addDesignSupremeElement('button')" class="p-2 rounded-xl border bg-white text-xs font-bold">Botão</button>
              <button type="button" onclick="addDesignSupremeElement('card')" class="p-2 rounded-xl border bg-white text-xs font-bold">Card</button>
              <button type="button" onclick="addDesignSupremeElement('image')" class="p-2 rounded-xl border bg-white text-xs font-bold">Espaço de imagem</button>
              <button type="button" onclick="addDesignSupremeElement('divider')" class="p-2 rounded-xl border bg-white text-xs font-bold">Separador</button>
            </div>
            <strong class="block text-xs pt-2">APARÊNCIA DA TELA</strong>
            <label class="flex items-center justify-between gap-2 text-xs">Fundo <input aria-label="Fundo da tela suprema" type="color" value="${d.background}" oninput="updateDesignSupremeColor('background', this.value)" class="w-10 h-8"></label>
            <label class="flex items-center justify-between gap-2 text-xs">Texto padrão <input aria-label="Texto da tela suprema" type="color" value="${d.text}" oninput="updateDesignSupremeColor('text', this.value)" class="w-10 h-8"></label>
          </section>
        </div>
        <div id="design-supreme-editor" class="space-y-2"><p class="text-[10px] text-gray-500">Quando adicionar um componente, os controles para editar o conteúdo aparecerão aqui.</p></div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="resetDesignSupreme()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs">Limpar e recomeçar</button>
          <button type="button" onclick="completeDesignSupreme()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-medal"></i> Concluir criação</button>
        </div>
        <p class="text-[10px] text-gray-500 text-center">Você decide o que criar. Não existe modelo pronto nem resposta errada.</p>
      </div>`;
  }

  // Mini-chefe de IA: criação livre de prompts, com prévia montada em tempo real.
  if (type === 'ia_prompt_studio') {
    return `
      ${goalHtml}
      <div class="lab-box space-y-3">
        <p class="text-[11px] text-gray-600 text-center">Não há uma frase pronta para copiar. Pense no que você precisa e monte seu próprio pedido.</p>
        <div class="space-y-2 text-left">
          <label class="block text-xs font-bold">1. Quem a IA deve ser? <span class="font-normal text-gray-500">(papel)</span>
            <input id="ia-prompt-role" oninput="updateIAPromptStudio()" maxlength="180" placeholder="Ex.: uma professora de história paciente" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal">
          </label>
          <label class="block text-xs font-bold">2. O que você quer que ela faça? <span class="font-normal text-gray-500">(tarefa)</span>
            <textarea id="ia-prompt-task" oninput="updateIAPromptStudio()" maxlength="300" rows="2" placeholder="Ex.: explicar a Revolução Francesa" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">3. Que contexto ou exemplo pode ajudar?
            <textarea id="ia-prompt-context" oninput="updateIAPromptStudio()" maxlength="300" rows="2" placeholder="Ex.: estou no 8º ano e gosto de exemplos do cotidiano" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">4. Como você quer receber a resposta? <span class="font-normal text-gray-500">(formato)</span>
            <input id="ia-prompt-format" oninput="updateIAPromptStudio()" maxlength="180" placeholder="Ex.: em 5 tópicos e com uma pergunta no final" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal">
          </label>
          <label class="block text-xs font-bold">5. Tem algo que a IA deve evitar?
            <input id="ia-prompt-limits" oninput="updateIAPromptStudio()" maxlength="180" placeholder="Ex.: não use palavras difíceis nem textos longos" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal">
          </label>
        </div>
        <div class="rounded-xl bg-[#262324] p-3 text-left">
          <div class="text-[10px] font-black uppercase tracking-wide text-[#fbd45c] mb-2">Seu prompt em construção</div>
          <pre id="ia-prompt-preview" class="whitespace-pre-wrap break-words text-[11px] leading-relaxed text-white font-sans">Preencha os campos para montar seu prompt aqui...</pre>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="resetIAPromptStudio()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs">Limpar e tentar outra ideia</button>
          <button type="button" onclick="completeIAPromptStudio()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-medal"></i> Concluir prompt</button>
        </div>
        <p class="text-[10px] text-gray-500 text-center">Você pode mudar tudo quantas vezes quiser. A medalha é pela experiência de criar e testar sua ideia.</p>
      </div>`;
  }

  // Chefe supremo de IA: planejamento autoral de um projeto social com IA.
  if (type === 'ia_project_studio') {
    return `
      ${goalHtml}
      <div class="lab-box space-y-3">
        <p class="text-[11px] text-gray-600 text-center">Você é a líder do projeto. Crie uma proposta do seu jeito: escolha o problema, imagine uma solução e pense em como cuidar das pessoas que vão usá-la.</p>
        <div class="space-y-2 text-left">
          <label class="block text-xs font-bold">Nome do projeto
            <input id="ia-project-name" oninput="updateIAProjectStudio()" maxlength="100" placeholder="Dê um nome à sua ideia" class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal">
          </label>
          <label class="block text-xs font-bold">1. Qual problema você quer ajudar a resolver?
            <textarea id="ia-project-problem" oninput="updateIAProjectStudio()" maxlength="300" rows="2" placeholder="Ex.: muitas meninas não conseguem tirar dúvidas enquanto estudam." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">2. Quem será beneficiado?
            <textarea id="ia-project-audience" oninput="updateIAProjectStudio()" maxlength="220" rows="2" placeholder="Ex.: estudantes que acessam a internet pelo celular." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">3. Como a IA vai ajudar? Descreva sua solução.
            <textarea id="ia-project-solution" oninput="updateIAProjectStudio()" maxlength="350" rows="3" placeholder="Ex.: uma assistente que explica assuntos, cria resumos e sugere exercícios." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">4. Quais recursos ou funções ela terá?
            <textarea id="ia-project-features" oninput="updateIAProjectStudio()" maxlength="300" rows="2" placeholder="Ex.: perguntas por texto, áudio, resumos e exemplos." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">5. Como será acessível para diferentes pessoas?
            <textarea id="ia-project-access" oninput="updateIAProjectStudio()" maxlength="250" rows="2" placeholder="Ex.: funcionar em celulares simples, usar linguagem clara e permitir áudio." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">6. Como vai proteger a privacidade?
            <textarea id="ia-project-privacy" oninput="updateIAProjectStudio()" maxlength="250" rows="2" placeholder="Ex.: não pedir endereço, senha ou dados pessoais desnecessários." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
          <label class="block text-xs font-bold">7. Como você descobrirá se o projeto está funcionando?
            <textarea id="ia-project-impact" oninput="updateIAProjectStudio()" maxlength="250" rows="2" placeholder="Ex.: ouvir as estudantes e observar se conseguem resolver dúvidas." class="w-full mt-1 rounded-xl border p-2.5 text-xs font-normal"></textarea>
          </label>
        </div>
        <section class="rounded-2xl border-2 border-[#4c4e80] bg-white p-3 text-left">
          <div class="flex items-center justify-between gap-2 mb-2"><strong class="text-xs text-[#4c4e80]">PRÉVIA DA SUA PROPOSTA</strong><span class="text-[9px] text-gray-400">Atualizada enquanto você cria</span></div>
          <div id="ia-project-preview" class="space-y-2 text-[11px] text-gray-700"><p class="text-gray-400">Sua proposta vai aparecer aqui.</p></div>
        </section>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="resetIAProjectStudio()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs">Limpar projeto</button>
          <button type="button" onclick="completeIAProjectStudio()" class="py-2.5 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-medal"></i> Finalizar projeto</button>
        </div>
        <p class="text-[10px] text-gray-500 text-center">Sua proposta será organizada em um arquivo para guardar. Não existe uma única solução correta.</p>
      </div>`;
  }

  // 1) Montar Paleta / Contraste ao vivo
  if (type === 'palette_build') {
    const pairs = cfg.pairs || [
      { bg: '#ffffff', fg: '#fadaa3', label: 'Branco + Amarelo Pastel', good: false },
      { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo Escuro + Amarelo Vibrante', good: true },
      { bg: '#e5e7eb', fg: '#ffffff', label: 'Cinza Claro + Branco', good: false }
    ];
    widgetState.challenge.config.pairs = pairs;
    return `
      ${goalHtml}
      <div class="lab-box space-y-3 text-center">
        <div id="ch-pal-preview" class="p-4 rounded-2xl border-2 border-dashed border-gray-300 bg-white text-gray-500 font-heading font-black text-xs transition-all">
          Toque em uma paleta abaixo para testar ao vivo!
        </div>
        <div class="space-y-2">
          ${pairs.map((p, i) => `
            <button type="button" id="ch-pal-btn-${i}" onclick="chPickPalette(${i})" class="w-full p-2.5 rounded-xl border-2 border-gray-200 bg-white flex items-center justify-between text-xs font-bold">
              <span class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full border" style="background:${p.bg}"></span>
                <span class="w-5 h-5 rounded-full border -ml-3" style="background:${p.fg}"></span>
                ${escapeHtml(p.label)}
              </span>
              <i class="fa-solid fa-eye text-gray-400"></i>
            </button>
          `).join('')}
        </div>
        <button type="button" onclick="submitPaletteChallenge()" class="w-full py-3 btn-3d btn-3d-rosa text-xs">
          <i class="fa-solid fa-check"></i> Aplicar Paleta
        </button>
      </div>`;
  }

  // 2) Lâmpadas Binárias Avaliadas
  if (type === 'binary_build') {
    const bits = cfg.bits || [8, 4, 2, 1];
    widgetState.challenge.config.bits = bits;
    bits.forEach(b => { widgetState.challenge.binaryBits[b] = false; });
    return `
      ${goalHtml}
      <div class="lab-box-dark text-center space-y-3">
        <div class="bulb-grid">
          ${bits.map(b => `
            <button type="button" onclick="chToggleBit(${b})" id="ch-bulb-${b}" class="bulb-card">
              <i class="fa-solid fa-lightbulb bulb-icon"></i>
              <span class="state font-mono font-bold text-xs text-gray-400">0</span>
              <span class="text-[9px] font-heading font-black text-gray-500">+${b}</span>
            </button>
          `).join('')}
        </div>
        <div class="p-2 rounded-xl bg-black/40 border border-gray-700 flex justify-between px-4 font-mono text-xs">
          <span class="text-gray-300">Código: <strong id="ch-bin-code" class="text-white">${bits.map(() => '0').join('')}</strong></span>
          <span class="text-gray-300">Soma: <strong id="ch-bin-sum" class="text-[#fbd45c]">0</strong></span>
        </div>
        <button type="button" onclick="submitBinaryChallenge()" class="w-full py-3 btn-3d btn-3d-amarelo text-xs">
          <i class="fa-solid fa-bolt"></i> Validar Código Binário
        </button>
      </div>`;
  }

  // 3) Montar Prompt Avaliado
  if (type === 'prompt_build') {
    const chips = cfg.chips || [];
    return `
      ${goalHtml}
      <div class="lab-box text-left space-y-3">
        <div id="ch-prompt-zone" class="chip-dropzone font-mono text-xs">
          <span class="text-gray-400 italic text-[11px]">Toque nos blocos certos...</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${chips.map((c, i) => `
            <button type="button" onclick="chTogglePromptChip(this, ${i})" class="code-chip">
              <span class="text-[8px] opacity-60 mr-1">${escapeHtml(c.tag)}:</span>${escapeHtml(c.text)}
            </button>
          `).join('')}
        </div>
        <button type="button" onclick="submitPromptChallenge()" class="w-full py-3 btn-3d btn-3d-rosa text-xs">
          <i class="fa-solid fa-paper-plane"></i> Enviar Comando para IA
        </button>
      </div>`;
  }

  // Labirinto interativo do robô
  if (type === 'robot_maze') {
    return `${goalHtml}${renderRobotMazeWidget(cfg, true)}`;
  }

  // 4) Sequenciar Algoritmo Avaliado
  if (type === 'algo_order') {
    const steps = cfg.steps || [];
    return `
      ${goalHtml}
      <div class="lab-box text-center space-y-3">
        <div id="ch-algo-zone" class="p-2.5 bg-white rounded-xl border-2 border-dashed border-[#4c4e80] min-h-[48px] space-y-1 text-xs font-bold text-[#4c4e80] text-left">
          <span class="text-gray-400 font-normal italic text-[11px]">Toque na ordem exata...</span>
        </div>
        <div class="space-y-1.5">
          ${steps.map((s, i) => `
            <button type="button" id="ch-algo-btn-${i}" onclick="chAddAlgoStep(${i})" class="w-full py-2 px-3 rounded-xl bg-gray-100 text-xs font-bold text-gray-700 text-left border flex items-center justify-between">
              <span class="flex items-center gap-2">${cfg.flowchart ? renderFlowchartShape(s.text, true) : escapeHtml(s.text)}</span><i class="fa-solid fa-plus text-xs text-gray-400"></i>
            </button>
          `).join('')}
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="chResetAlgo()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-heading font-bold text-[10px]">
            <i class="fa-solid fa-rotate-left"></i> Limpar
          </button>
          <button type="button" onclick="submitAlgoChallenge()" class="py-2.5 btn-3d btn-3d-roxo text-[10px]">
            <i class="fa-solid fa-play"></i> Validar Robô
          </button>
        </div>
      </div>`;
  }

  // 5) Phishing / Auditoria de Sinais Avaliada
  if (type === 'phishing_spot') {
    const items = cfg.items || [];
    return `
      ${goalHtml}
      <div class="lab-box space-y-2.5 text-left">
        <div class="flex justify-between text-[10px] font-heading font-black text-[#4c4e80]">
          <span>TOQUE NOS SINAIS DE PERIGO:</span>
          <span id="ch-phish-count">0 / ${cfg.totalBad || items.filter(x => x.bad).length}</span>
        </div>
        <div class="space-y-1.5">
          ${items.map((it, i) => `
            <button type="button" id="ch-phish-${i}" onclick="chSpotPhishing(${i})" class="w-full text-left p-2.5 rounded-xl bg-white border-2 border-gray-200 text-xs font-semibold hover:border-[#4c4e80] transition-all">
              ${escapeHtml(it.text)}
            </button>
          `).join('')}
        </div>
      </div>`;
  }

  // 6) Criar Senha Forte Avaliada
  if (type === 'password_build') {
    return `
      ${goalHtml}
      <div class="lab-box text-center space-y-3">
        <input id="ch-pass-input" type="text" oninput="chCheckPassword(this.value)" placeholder="Crie uma senha forte de teste..." class="w-full px-4 py-3 rounded-xl border-2 border-gray-300 text-xs font-mono font-bold outline-none focus:border-[#4c4e80]">
        <div id="ch-pass-meter" class="p-3 rounded-xl bg-gray-100 text-xs font-bold text-gray-500">
          Força: 0% — Adicione letras, números e símbolos (!@#)
        </div>
        <button type="button" onclick="submitPasswordChallenge()" class="w-full py-3 btn-3d btn-3d-rosa text-xs">
          <i class="fa-solid fa-shield-halved"></i> Testar Escudo
        </button>
      </div>`;
  }

  // 7) Portas Lógicas (SE / E / OU) Avaliadas
  if (type === 'logic_door') {
    const mode = cfg.mode || 'AND';
    const labelA = cfg.labelA || 'Condição A';
    const labelB = cfg.labelB || 'Condição B';
    return `
      ${goalHtml}
      <div class="lab-box-dark text-center space-y-3">
        <p class="text-[11px] font-mono text-gray-300">
          Regra: <strong>${escapeHtml(labelA)} ${mode === 'AND' ? 'E' : 'OU'} ${escapeHtml(labelB)}</strong>
        </p>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" id="ch-gate-a" onclick="chToggleGate('A')" class="p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300">
            ${escapeHtml(labelA)}: <span class="text-rose-400">FALSO</span>
          </button>
          <button type="button" id="ch-gate-b" onclick="chToggleGate('B')" class="p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300">
            ${escapeHtml(labelB)}: <span class="text-rose-400">FALSO</span>
          </button>
        </div>
        <div id="ch-gate-status" class="p-2.5 rounded-xl bg-rose-900/50 border border-rose-500 text-xs font-heading font-black text-rose-200">
          <i class="fa-solid fa-lock mr-1"></i> PORTA TRANCADA
        </div>
        <button type="button" onclick="submitLogicDoorChallenge()" class="w-full py-3 btn-3d btn-3d-amarelo text-xs">
          <i class="fa-solid fa-check"></i> Verificar Porta
        </button>
      </div>`;
  }

  // 8) Caça ao Bug no Código Avaliado
  if (type === 'code_fix') {
    const lines = cfg.lines || [];
    return `
      ${goalHtml}
      <div class="lab-box-dark text-left space-y-2 font-mono text-[11px]">
        ${lines.map((l, i) => `
          <button type="button" onclick="submitCodeFixChallenge(this, ${Boolean(l.isBug)})" class="w-full text-left p-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-100 border border-gray-700 flex gap-2">
            <span class="text-gray-500">${i + 1}</span>
            <span>${escapeHtml(l.code)}</span>
          </button>
        `).join('')}
      </div>`;
  }

  // 9) Caça ao Bug Visual de UI Avaliado
  if (type === 'ui_fix') {
    const bugs = cfg.bugs || [];
    return `
      ${goalHtml}
      <div class="lab-box space-y-2.5 text-center">
        <span id="ch-uifix-count" class="text-[10px] font-heading font-black text-[#4c4e80]">0 / ${bugs.length} CORRIGIDOS</span>
        <div class="bg-gray-900 p-2 rounded-2xl max-w-[240px] mx-auto">
          <div class="bg-white rounded-xl p-2.5 space-y-2 text-left">
            ${bugs.map((b, i) => `
              <div id="ch-uibug-${i}" onclick="chFixUiBug(${i})" class="cursor-pointer rounded-lg">${b.brokenHtml}</div>
            `).join('')}
          </div>
        </div>
      </div>`;
  }

  // 10) Caixa de Variável Avaliada
  if (type === 'variable_build') {
    const varName = cfg.varName || 'pontos';
    const startVal = cfg.startVal ?? 0;
    return `
      ${goalHtml}
      <div class="lab-box text-center space-y-3">
        <div class="max-w-[160px] mx-auto p-3.5 rounded-2xl bg-[#4c4e80] border-4 border-[#fbd45c]">
          <span class="text-[9px] font-mono text-[#fbd45c] block">${escapeHtml(varName)}</span>
          <span id="ch-var-val" class="font-mono font-black text-3xl text-white">${startVal}</span>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <button type="button" onclick="chMutateVar('reset')" class="code-chip text-[10px]">= 0</button>
          <button type="button" onclick="chMutateVar('add1')" class="code-chip text-[10px]">+ 1</button>
          <button type="button" onclick="chMutateVar('add10')" class="code-chip text-[10px]">+ 10</button>
        </div>
        <button type="button" onclick="submitVariableChallenge()" class="w-full py-3 btn-3d btn-3d-rosa text-xs">
          <i class="fa-solid fa-check"></i> Conferir Valor
        </button>
      </div>`;
  }

  // 11) Mochila Array Avaliada
  if (type === 'array_build') {
    const options = cfg.options || ['Escudo', 'Estrela', 'Gema'];
    return `
      ${goalHtml}
      <div class="lab-box text-center space-y-3">
        <p class="text-[11px] text-gray-600">Monte sua lista. <strong>push()</strong> adiciona no final; <strong>pop()</strong> sempre remove o último item. Você pode testar os dois até chegar ao resultado pedido.</p>
        <div class="flex items-center justify-between border-b border-gray-200 pb-2"><span class="text-[10px] font-black text-[#4c4e80]">SUA MOCHILA</span><span id="ch-arr-len" class="text-[10px] font-mono font-bold text-[#e1345e]">length: ${widgetState.challenge.arrayItems.length}</span></div>
        <div id="ch-arr-slots" class="space-y-1 text-left">${widgetState.challenge.arrayItems.map((it, idx) => `<div class="p-2 px-3 rounded-xl bg-white border border-purple-200 flex items-center justify-between text-xs font-bold"><span class="font-mono text-[#e1345e]">mochila[${idx}]</span><span class="text-[#4c4e80]">${escapeHtml(it)}</span></div>`).join('')}</div>
        <div class="rounded-xl bg-purple-50 border border-purple-100 p-2 text-left"><p class="text-[10px] font-bold text-[#4c4e80]">ÚLTIMA AÇÃO</p><p id="ch-arr-feedback" class="text-[11px] text-gray-600">${widgetState.challenge.arrayLastAction}</p></div>
        <div class="flex flex-wrap gap-1.5 justify-center">${options.map((it, i) => `<button type="button" onclick="chPushArray(${i})" class="code-chip text-[10px]">+ push(${escapeHtml(it)})</button>`).join('')}</div>
        <button type="button" onclick="chPopArray()" class="px-3 py-2 rounded-lg bg-rose-100 text-rose-700 border border-rose-300 font-mono font-bold text-xs">pop() · retirar último item</button>
        <button type="button" onclick="submitArrayChallenge()" class="w-full py-3 btn-3d btn-3d-rosa text-xs"><i class="fa-solid fa-check"></i> Validar Mochila</button>
      </div>`;
  }

  // 12) Cifra de César Avaliada
  if (type === 'cipher_build') {
    const plain = cfg.plain || 'OI';
    return `
      ${goalHtml}
      <div class="lab-box-dark text-center space-y-3">
        <p class="text-xs text-gray-300">Texto original: <strong class="font-mono text-white">${escapeHtml(plain)}</strong></p>
        <div class="flex items-center gap-2 text-xs text-gray-300">
          <span>Chave: <strong id="ch-cipher-k" class="text-[#fbd45c]">+1</strong></span>
          <input type="range" min="1" max="10" value="1" oninput="chUpdateCipher(this.value)" class="flex-1 accent-[#fbd45c]">
        </div>
        <div class="p-3 rounded-xl bg-black/50 border border-[#fbd45c]/50">
          <span class="text-[9px] text-gray-400 block">RESULTADO CIFRADO</span>
          <span id="ch-cipher-out" class="font-mono font-black text-lg text-[#fbd45c]">${escapeHtml(applyCaesarShift(plain, 1))}</span>
        </div>
        <button type="button" onclick="submitCipherChallenge()" class="w-full py-3 btn-3d btn-3d-amarelo text-xs">
          <i class="fa-solid fa-lock"></i> Enviar Mensagem Cifrada
        </button>
      </div>`;
  }

  // Fallback Padrão: Múltipla Escolha Embaralhada (para temas conceituais/éticos)
  const shuffledOptions = [...(ch.options || [])].sort(() => Math.random() - 0.5);
  return `
    ${goalHtml}
    <div class="space-y-2.5">
      ${shuffledOptions.map(opt => `
        <button type="button" onclick="evaluateAnswer(this, ${Boolean(opt.correct)})" class="option-card">
          <span>${escapeHtml(opt.text)}</span>
          <i class="fa-solid fa-chevron-right text-gray-300 text-xs"></i>
        </button>
      `).join('')}
    </div>`;
}

// Mini-chefe de Dados: estado e ações da limpeza da base.
let dataCleaningExcluded = new Set();
let dataCleaningRecords = [];
function updateDataCleaningView() {
  dataCleaningRecords.forEach((_,i)=>{
    const row=document.getElementById(`data-clean-row-${i}`); if(!row)return;
    const excluded=dataCleaningExcluded.has(i);
    row.style.opacity=excluded?'0.42':'1'; row.style.background=excluded?'#fee2e2':'#ffffff';
    row.style.textDecoration=excluded?'line-through':'none';
  });
  const count=document.getElementById('data-clean-count'); if(count)count.textContent=`${dataCleaningExcluded.size} de ${dataCleaningRecords.length}`;
  const status=document.getElementById('data-clean-status');
  if(status)status.textContent=dataCleaningExcluded.size?`${dataCleaningExcluded.size} registro(s) separado(s). Toque novamente em uma linha para restaurá-la.`:'Nenhuma linha separada ainda.';
}
function toggleDataCleaningRecord(index) {
  if(dataCleaningExcluded.has(index))dataCleaningExcluded.delete(index);else dataCleaningExcluded.add(index);
  updateDataCleaningView();
}
function resetDataCleaning(){dataCleaningExcluded=new Set();updateDataCleaningView();}
function completeDataCleaning(){
  const expected=[3,4]; const ok=dataCleaningExcluded.size===expected.length&&expected.every(i=>dataCleaningExcluded.has(i));
  if(!ok){showToast('Continue investigando: há um registro repetido e outro com informação incompleta. Você pode tentar novamente sem perder nada.','warn');return;}
  handleInteractiveChallengeResult(true);
}

// Chefe Supremo de Dados: visualização e narrativa a partir de conjuntos de exemplo.
const dataStorySets={
  study:{title:'Tempo semanal de estudo',labels:['Lia','Bia','Nina','Eva'],values:[2,5,3,4],unit:'horas'},
  books:{title:'Livros lidos no semestre',labels:['Lia','Bia','Nina','Eva'],values:[3,1,4,2],unit:'livros'},
  interests:{title:'Interesses em tecnologia',labels:['Design','Dados','IA','Jogos'],values:[8,5,7,10],unit:'votos'}
};
let dataStoryDataset='study'; let dataStoryChart='bars'; let dataStoryPublished=false;
function selectDataStoryDataset(key){if(!dataStorySets[key])return;dataStoryDataset=key;renderDataStoryChart();}
function selectDataStoryChart(type){dataStoryChart=type==='table'?'table':'bars';renderDataStoryChart();}
function renderDataStoryChart(){
  const set=dataStorySets[dataStoryDataset]; const host=document.getElementById('data-story-chart'); if(!host)return;
  const title=document.getElementById('data-story-preview-title');if(title)title.textContent=set.title;
  ['study','books','interests'].forEach(k=>{const b=document.getElementById(`data-story-set-${k}`);if(b){b.style.background=k===dataStoryDataset?'#4c4e80':'#ffffff';b.style.color=k===dataStoryDataset?'#ffffff':'#4c4e80';b.style.borderColor=k===dataStoryDataset?'#4c4e80':'#d1d5db';}});
  ['bars','table'].forEach(k=>{const b=document.getElementById(`data-story-chart-${k}`);if(b){b.style.background=k===dataStoryChart?'#fbd45c':'#ffffff';b.style.borderColor=k===dataStoryChart?'#4c4e80':'#d1d5db';}});
  if(dataStoryChart==='table'){
    host.innerHTML=`<table class="w-full text-[10px] text-left"><thead><tr class="border-b text-[#4c4e80]"><th class="p-2">Categoria</th><th class="p-2 text-right">${escapeHtml(set.unit)}</th></tr></thead><tbody>${set.labels.map((l,i)=>`<tr class="border-b"><td class="p-2">${escapeHtml(l)}</td><td class="p-2 text-right font-bold">${set.values[i]}</td></tr>`).join('')}</tbody></table>`;
  }else{
    const max=Math.max(...set.values);
    host.innerHTML=set.labels.map((l,i)=>`<div class="grid grid-cols-[58px_1fr_28px] gap-2 items-center text-[10px]"><span class="font-bold text-gray-600">${escapeHtml(l)}</span><div class="h-5 rounded-md bg-[#eee6db] overflow-hidden"><div class="h-full rounded-md" style="width:${Math.max(5,set.values[i]/max*100)}%;background:#4c4e80"></div></div><strong class="text-right text-[#4c4e80]">${set.values[i]}</strong></div>`).join('');
  }
}
function updateDataStoryTitle(){const input=document.getElementById('data-story-title');const preview=document.getElementById('data-story-preview-title');if(input&&preview&&input.value.trim())preview.textContent=input.value.trim();else if(preview)preview.textContent=dataStorySets[dataStoryDataset].title;}
function resetDataStoryBuilder(){
  dataStoryDataset='study';dataStoryChart='bars';dataStoryPublished=false;
  const title=document.getElementById('data-story-title');const insight=document.getElementById('data-story-insight');
  if(title)title.value='';if(insight)insight.value='';
  const result=document.getElementById('data-story-published-result');if(result)result.classList.add('hidden');
  const publish=document.getElementById('data-story-publish-btn');if(publish){publish.disabled=false;publish.classList.remove('opacity-50');publish.innerHTML='<i class="fa-solid fa-medal"></i> Publicar descoberta';}
  renderDataStoryChart();
}
function completeDataStoryBuilder(){
  const title=(document.getElementById('data-story-title')?.value||'').trim();const insight=(document.getElementById('data-story-insight')?.value||'').trim();
  if(!title||!insight){showToast('Dê um título e escreva o que você descobriu antes de publicar.','warn');return;}
  if(dataStoryPublished)return;
  dataStoryPublished=true;
  const publish=document.getElementById('data-story-publish-btn');if(publish){publish.disabled=true;publish.classList.add('opacity-50');publish.innerHTML='<i class="fa-solid fa-check"></i> Publicada';}
  const result=document.getElementById('data-story-published-result');if(result)result.classList.remove('hidden');
  handleInteractiveChallengeResult(true);
}

function getDataStoryExportContent(){
  const title=(document.getElementById('data-story-title')?.value||'').trim()||dataStorySets[dataStoryDataset].title;
  const insight=(document.getElementById('data-story-insight')?.value||'').trim()||'Ainda não foi adicionada uma interpretação.';
  return {title,insight,set:dataStorySets[dataStoryDataset],chart:dataStoryChart};
}
function exportDataStoryImage(){
  const {title,insight,set,chart}=getDataStoryExportContent();
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=900;
  const ctx=canvas.getContext('2d');if(!ctx){showToast('Não foi possível criar a imagem neste dispositivo.','warn');return;}
  ctx.fillStyle='#eee6db';ctx.fillRect(0,0,1200,900);
  ctx.fillStyle='#ffffff';ctx.fillRect(54,54,1092,792);
  ctx.fillStyle='#4c4e80';ctx.fillRect(54,54,1092,150);
  ctx.fillStyle='#fadaa3';ctx.font='bold 24px Arial';ctx.fillText('AMELIAS PLAY  |  MINHA HISTÓRIA COM DADOS',88,104);
  ctx.fillStyle='#ffffff';ctx.font='bold 42px Arial';wrapCanvasText(ctx,title,88,164,1010,48,2);
  ctx.fillStyle='#4c4e80';ctx.font='bold 25px Arial';ctx.fillText(set.title,88,258);
  ctx.fillStyle='#777777';ctx.font='20px Arial';ctx.fillText(chart==='bars'?'Visualização: gráfico de barras':'Visualização: tabela',88,296);
  if(chart==='bars'){
    const max=Math.max(...set.values,1),left=230,top=360,barMax=730,rowH=82;
    set.labels.forEach((label,i)=>{const y=top+i*rowH;ctx.fillStyle='#262324';ctx.font='bold 23px Arial';ctx.textAlign='right';ctx.fillText(label,left-22,y+31);ctx.textAlign='left';ctx.fillStyle='#eee6db';ctx.fillRect(left,y,barMax,38);ctx.fillStyle='#4c4e80';ctx.fillRect(left,y,Math.max(8,set.values[i]/max*barMax),38);ctx.fillStyle='#262324';ctx.font='bold 22px Arial';ctx.fillText(String(set.values[i])+' '+set.unit,left+barMax+18,y+29);});
  }else{
    const x=130,y=355,w=940,rowH=62;ctx.fillStyle='#4c4e80';ctx.fillRect(x,y,w,54);ctx.fillStyle='#ffffff';ctx.font='bold 22px Arial';ctx.fillText('Categoria',x+24,y+35);ctx.textAlign='right';ctx.fillText(set.unit,x+w-24,y+35);ctx.textAlign='left';
    set.labels.forEach((label,i)=>{const yy=y+54+i*rowH;ctx.fillStyle=i%2?'#f7f4ef':'#ffffff';ctx.fillRect(x,yy,w,rowH);ctx.fillStyle='#262324';ctx.font='22px Arial';ctx.fillText(label,x+24,yy+39);ctx.textAlign='right';ctx.font='bold 22px Arial';ctx.fillText(String(set.values[i]),x+w-24,yy+39);ctx.textAlign='left';});
  }
  ctx.fillStyle='#4c4e80';ctx.font='bold 24px Arial';ctx.fillText('O QUE EU DESCOBRI',88,710);
  ctx.fillStyle='#262324';ctx.font='21px Arial';wrapCanvasText(ctx,insight,88,752,1020,30,3);
  ctx.fillStyle='#888888';ctx.font='16px Arial';ctx.fillText('Dados fictícios para atividade educativa.',88,820);
  canvas.toBlob(blob=>{if(!blob){showToast('Não foi possível gerar a imagem.','warn');return;}downloadDataStoryBlob(blob,'minha-historia-com-dados.png');},'image/png');
}
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,maxLines){
  const words=String(text||'').split(/\s+/);let line='',lines=[];
  for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}
  if(line)lines.push(line);if(lines.length>maxLines){lines=lines.slice(0,maxLines);let last=lines[maxLines-1];while(ctx.measureText(last+'…').width>maxWidth&&last.length)last=last.slice(0,-1);lines[maxLines-1]=last+'…';}
  lines.forEach((item,i)=>ctx.fillText(item,x,y+i*lineHeight));
}
function downloadDataStoryBlob(blob,filename){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}

// Chefe Supremo de Segurança: central interativa de resposta a incidentes.
const securitySupremeStages = [
  {
    title: '1. Conter o incidente',
    tag: 'ALERTA RECEBIDO',
    scene: 'A conta do clube de tecnologia de uma amiga começou a enviar links estranhos. Ela não reconhece as mensagens e teme ter perdido o acesso.',
    task: 'O primeiro objetivo é impedir que a situação piore. Escolha as ações que ajudam a conter o problema.',
    actions: [
      { id: 'end_sessions', title: 'Encerrar sessões desconhecidas', detail: 'Usar as configurações oficiais da plataforma para sair de dispositivos que ela não reconhece.', good: true },
      { id: 'official_support', title: 'Abrir o aplicativo ou site oficial', detail: 'Acessar a plataforma digitando o endereço conhecido ou usando o app já instalado.', good: true },
      { id: 'reply_attacker', title: 'Responder à pessoa que enviou o link', detail: 'Tentar negociar com quem parece estar controlando a conta.', good: false },
      { id: 'share_code', title: 'Enviar o código recebido por SMS', detail: 'Compartilhar o código de verificação com alguém que promete ajudar.', good: false }
    ]
  },
  {
    title: '2. Recuperar e fortalecer',
    tag: 'ACESSO EM RECUPERAÇÃO',
    scene: 'A amiga conseguiu entrar novamente pelo canal oficial. Agora é hora de reduzir o risco de outra invasão.',
    task: 'Monte o conjunto de cuidados para proteger a conta recuperada e outras contas relacionadas.',
    actions: [
      { id: 'new_unique_password', title: 'Criar uma senha nova e exclusiva', detail: 'Trocar a senha da conta afetada e não reutilizá-la em outros serviços.', good: true },
      { id: 'enable_2fa', title: 'Ativar a verificação em duas etapas', detail: 'Adicionar uma segunda camada de proteção, preferencialmente com um método seguro disponível.', good: true },
      { id: 'check_recovery', title: 'Conferir e-mail e telefone de recuperação', detail: 'Verificar se os dados de recuperação continuam sendo os da dona da conta.', good: true },
      { id: 'reuse_old', title: 'Reutilizar a senha antiga em todos os apps', detail: 'Assim fica mais fácil lembrar de tudo, mas uma única senha exposta pode afetar várias contas.', good: false },
      { id: 'disable_alerts', title: 'Desativar avisos de segurança', detail: 'Ignorar alertas para não receber notificações incômodas.', good: false }
    ]
  },
  {
    title: '3. Proteger a comunidade',
    tag: 'PREVENÇÃO E CUIDADO',
    scene: 'A conta já está protegida, mas algumas pessoas receberam mensagens falsas. É importante evitar que mais alguém caia no golpe.',
    task: 'Escolha como comunicar o incidente e ajudar as pessoas afetadas sem expor informações privadas.',
    actions: [
      { id: 'warn_contacts', title: 'Avisar os contatos por outro canal', detail: 'Explicar que as mensagens anteriores eram falsas e pedir que ninguém abra os links.', good: true },
      { id: 'report_platform', title: 'Reportar o incidente à plataforma', detail: 'Usar os recursos oficiais de denúncia e suporte.', good: true },
      { id: 'preserve_evidence', title: 'Guardar evidências com cuidado', detail: 'Salvar registros relevantes sem publicar códigos, senhas, telefones ou dados pessoais.', good: true },
      { id: 'spread_link', title: 'Reencaminhar o link para todo mundo testar', detail: 'Isso pode ampliar o alcance do golpe e colocar outras pessoas em risco.', good: false },
      { id: 'post_private', title: 'Publicar prints com dados pessoais', detail: 'Expor informações privadas pode criar um novo problema para quem foi afetada.', good: false }
    ]
  }
];
let securitySupremeStage = 0;
let securitySupremeSelected = new Set();
let securitySupremeCompleted = new Set();
let securitySupremeFeedback = '';
let securitySupremeFinished = false;
function resetSecuritySupremeState() {
  securitySupremeStage = 0;
  securitySupremeSelected = new Set();
  securitySupremeCompleted = new Set();
  securitySupremeFeedback = '';
  securitySupremeFinished = false;
}
function renderSecuritySupremeStage() {
  const stage = securitySupremeStages[securitySupremeStage];
  if (!stage) return '';
  const progress = securitySupremeCompleted.size;
  return `
    <div class="lab-box text-left space-y-3" id="security-supreme-lab">
      <div class="rounded-2xl bg-[#262324] text-white p-3 space-y-2">
        <div class="flex items-center justify-between gap-2"><span class="text-[9px] tracking-widest font-black text-[#fadaa3]">CENTRAL AMELIAS • SEGURANÇA DIGITAL</span><span class="text-[9px] rounded-full bg-[#e1345e] px-2 py-1 font-bold">${stage.tag}</span></div>
        <div class="flex gap-1.5" aria-label="Progresso da missão">${securitySupremeStages.map((_,i)=>`<span class="h-1.5 flex-1 rounded-full ${i<progress?'bg-[#fadaa3]':'bg-white/20'}"></span>`).join('')}</div>
        <div class="flex items-center justify-between"><strong class="text-sm">${stage.title}</strong><span class="text-[9px] text-gray-300">ETAPA ${securitySupremeStage+1}/3</span></div>
      </div>
      <div class="rounded-xl border border-[#e1345e]/30 bg-[#fff7f7] p-3 space-y-1"><p class="text-[9px] uppercase tracking-wider font-black text-[#e1345e]">O que aconteceu?</p><p class="text-xs text-gray-700 leading-relaxed">${stage.scene}</p></div>
      <p class="text-xs font-bold text-[#4c4e80]">${stage.task}</p>
      <p class="text-[10px] text-gray-500">Selecione as ações que você colocaria em prática. Você pode mudar suas escolhas antes de simular a resposta.</p>
      <div class="grid grid-cols-1 gap-2">${stage.actions.map(action=>{
        const selected=securitySupremeSelected.has(action.id);
        return `<button type="button" onclick="toggleSecuritySupremeAction('${action.id}')" aria-pressed="${selected}" class="w-full text-left rounded-xl border-2 p-3 transition-all ${selected?'border-[#4c4e80] bg-[#eee6db]':'border-gray-200 bg-white'}"><span class="flex items-start gap-2"><span class="mt-0.5 w-5 h-5 shrink-0 rounded-md border-2 flex items-center justify-center ${selected?'bg-[#4c4e80] border-[#4c4e80] text-white':'border-gray-300 text-transparent'}"><i class="fa-solid fa-check text-[10px]"></i></span><span class="min-w-0"><strong class="block text-xs text-[#262324]">${action.title}</strong><span class="block text-[10px] text-gray-500 mt-0.5 leading-relaxed">${action.detail}</span></span></span></button>`;
      }).join('')}</div>
      <div id="security-supreme-feedback" class="${securitySupremeFeedback?'':'hidden'} rounded-xl p-3 bg-[#fadaa3]/40 text-xs text-[#4c4e80]" aria-live="polite">${securitySupremeFeedback}</div>
      <div class="grid grid-cols-2 gap-2"><button type="button" onclick="resetSecuritySupremeStage()" class="py-2.5 rounded-xl bg-gray-200 text-gray-700 font-bold text-xs"><i class="fa-solid fa-rotate-left mr-1"></i> Limpar escolhas</button><button type="button" onclick="submitSecuritySupremeStage()" class="py-2.5 btn-3d btn-3d-roxo text-xs"><i class="fa-solid fa-shield-halved mr-1"></i> Simular resposta</button></div>
      <p class="text-[9px] text-gray-400 text-center">Simulação educativa. Nenhuma ação é executada em contas ou serviços reais.</p>
    </div>`;
}
function toggleSecuritySupremeAction(id) {
  if (securitySupremeFinished) return;
  if (securitySupremeSelected.has(id)) securitySupremeSelected.delete(id); else securitySupremeSelected.add(id);
  securitySupremeFeedback = '';
  const host=document.getElementById('graded-challenge-content')||document.getElementById('challenge-interaction')||document.getElementById('security-supreme-lab')?.parentElement;
  const current=document.getElementById('security-supreme-lab');
  if(current){const wrapper=document.createElement('div');wrapper.innerHTML=renderSecuritySupremeStage();current.replaceWith(wrapper.firstElementChild);}
}
function resetSecuritySupremeStage() {
  securitySupremeSelected=new Set();securitySupremeFeedback='';
  const current=document.getElementById('security-supreme-lab');
  if(current){const wrapper=document.createElement('div');wrapper.innerHTML=renderSecuritySupremeStage();current.replaceWith(wrapper.firstElementChild);}
}
function submitSecuritySupremeStage() {
  const stage=securitySupremeStages[securitySupremeStage];
  const required=stage.actions.filter(a=>a.good).map(a=>a.id);
  const selected=[...securitySupremeSelected];
  const missing=required.filter(id=>!securitySupremeSelected.has(id));
  const unsafe=selected.filter(id=>!stage.actions.find(a=>a.id===id)?.good);
  if(missing.length||unsafe.length){
    securitySupremeFeedback='Quase! Revise suas escolhas. Algumas ações ajudam a proteger a conta, enquanto outras podem aumentar o risco. Você pode ajustar tudo e simular novamente.';
    const current=document.getElementById('security-supreme-lab');
    if(current){const wrapper=document.createElement('div');wrapper.innerHTML=renderSecuritySupremeStage();current.replaceWith(wrapper.firstElementChild);}
    return;
  }
  securitySupremeCompleted.add(securitySupremeStage);
  if(securitySupremeStage<securitySupremeStages.length-1){
    securitySupremeStage++;securitySupremeSelected=new Set();securitySupremeFeedback='';
    const current=document.getElementById('security-supreme-lab');
    if(current){const wrapper=document.createElement('div');wrapper.innerHTML=renderSecuritySupremeStage();current.replaceWith(wrapper.firstElementChild);}
  } else {
    securitySupremeFinished=true;
    const host=document.getElementById('security-supreme-lab');
    if(host)host.innerHTML=`<div class="text-center space-y-3 py-4"><div class="w-16 h-16 mx-auto rounded-full bg-[#fadaa3] flex items-center justify-center text-3xl text-[#4c4e80]"><i class="fa-solid fa-shield-heart"></i></div><p class="text-lg font-black text-[#4c4e80]">Incidente controlado!</p><p class="text-xs text-gray-600 leading-relaxed">Você conteve o problema, ajudou a recuperar a conta e protegeu a comunidade. Uma Guardiã Digital sabe agir com calma, cuidado e responsabilidade.</p><div class="rounded-xl bg-[#eee6db] p-3 text-[10px] text-[#4c4e80] font-bold">MISSÃO CONCLUÍDA • 3 ETAPAS DE DEFESA</div></div>`;
    handleInteractiveChallengeResult(true);
  }
}

// Mini-chefe de IA: editor de prompt livre e sem gabarito.
function iaStudioValue(id) { return document.getElementById(id)?.value?.trim() || ''; }
function updateIAPromptStudio() {
  const fields = [
    ['Papel', 'ia-prompt-role'], ['Tarefa', 'ia-prompt-task'], ['Contexto e exemplos', 'ia-prompt-context'],
    ['Formato da resposta', 'ia-prompt-format'], ['O que evitar', 'ia-prompt-limits']
  ];
  const lines = fields.map(([label, id]) => { const value = iaStudioValue(id); return value ? `${label}: ${value}` : ''; }).filter(Boolean);
  const preview = document.getElementById('ia-prompt-preview');
  if (preview) preview.textContent = lines.length ? lines.join('\n\n') : 'Preencha os campos para montar seu prompt aqui...';
}
function resetIAPromptStudio() {
  ['ia-prompt-role','ia-prompt-task','ia-prompt-context','ia-prompt-format','ia-prompt-limits'].forEach(id => { const el=document.getElementById(id); if(el) el.value=''; });
  updateIAPromptStudio();
}
function completeIAPromptStudio() {
  const values=['ia-prompt-role','ia-prompt-task','ia-prompt-context','ia-prompt-format','ia-prompt-limits'].map(iaStudioValue);
  if (!values.some(Boolean)) { showToast('Escreva pelo menos uma parte do seu prompt antes de concluir.', 'warn'); return; }
  handleInteractiveChallengeResult(true);
}

// Chefe supremo de IA: editor de proposta e exportação do projeto criado.
const iaProjectFields = [
  ['Nome do projeto','ia-project-name'], ['Problema','ia-project-problem'], ['Público beneficiado','ia-project-audience'],
  ['Solução com IA','ia-project-solution'], ['Recursos e funções','ia-project-features'], ['Acessibilidade','ia-project-access'],
  ['Privacidade e segurança','ia-project-privacy'], ['Como avaliar o impacto','ia-project-impact']
];
function updateIAProjectStudio() {
  const preview=document.getElementById('ia-project-preview'); if(!preview) return;
  const values=iaProjectFields.map(([label,id])=>({label,value:iaStudioValue(id)})).filter(x=>x.value);
  if(!values.length){preview.innerHTML='<p class="text-gray-400">Sua proposta vai aparecer aqui.</p>';return;}
  preview.innerHTML=values.map(item=>`<div class="rounded-lg bg-[#eee6db] p-2"><strong class="block text-[10px] text-[#4c4e80] mb-0.5">${escapeHtml(item.label)}</strong><p class="whitespace-pre-wrap">${escapeHtml(item.value)}</p></div>`).join('');
}
function resetIAProjectStudio() {
  iaProjectFields.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.value='';});
  updateIAProjectStudio();
}
function completeIAProjectStudio() {
  const values=iaProjectFields.map(([label,id])=>({label,value:iaStudioValue(id)}));
  const filled=values.filter(x=>x.value);
  if(filled.length<2){showToast('Conte um pouco mais da sua ideia preenchendo pelo menos dois campos.', 'warn');return;}
  const content=values.map(x=>`${x.label}\n${x.value||'A definir'}`).join('\n\n');
  const blob=new Blob([`AMELIAS PLAY | PROPOSTA DE PROJETO COM IA\n\n${content}\n`],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='minha-proposta-de-projeto-com-IA.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1500);
  handleInteractiveChallengeResult(true);
}

// Editor livre do chefe supremo de Design.
const designSupremeDefaults = { background: '#ffffff', text: '#262324' };
let designSupremeColors = { ...designSupremeDefaults };
let designSupremeItems = [];
let designSupremeNextId = 1;
const designSupremePresets = {
  title: { label: 'Título', text: 'Meu título', tag: 'h2' },
  text: { label: 'Texto', text: 'Escreva sua mensagem aqui.', tag: 'p' },
  button: { label: 'Botão', text: 'Meu botão', tag: 'button' },
  card: { label: 'Card', text: 'Escreva o conteúdo do seu card.', tag: 'div' },
  image: { label: 'Espaço de imagem', text: 'Adicione uma descrição para sua imagem', tag: 'div' },
  divider: { label: 'Separador', text: '', tag: 'hr' }
};
function updateDesignSupremeColor(kind, value) {
  if (!['background','text'].includes(kind) || !/^#[0-9a-f]{6}$/i.test(value)) return;
  designSupremeColors[kind] = value;
  const preview = document.getElementById('design-supreme-preview');
  if (!preview) return;
  preview.style.backgroundColor = designSupremeColors.background;
  preview.style.color = designSupremeColors.text;
  if (kind === 'text') preview.querySelectorAll('[data-design-text]').forEach(el => el.style.color = value);
}
function addDesignSupremeElement(kind) {
  if (!designSupremePresets[kind]) return;
  const host = document.getElementById('design-supreme-components');
  if (!host) return;
  document.getElementById('design-supreme-empty')?.remove();
  const preset = designSupremePresets[kind];
  const item = { id: designSupremeNextId++, kind, text: preset.text, color: designSupremeColors.text, background: kind === 'button' || kind === 'card' ? '#4c4e80' : 'transparent' };
  designSupremeItems.push(item);
  renderDesignSupremeItems();
}
function renderDesignSupremeItems() {
  const host = document.getElementById('design-supreme-components');
  const editor = document.getElementById('design-supreme-editor');
  if (!host || !editor) return;
  host.innerHTML = '';
  designSupremeItems.forEach(item => {
    const node = document.createElement(item.kind === 'title' ? 'h2' : item.kind === 'text' ? 'p' : item.kind === 'divider' ? 'hr' : 'div');
    node.dataset.designId = String(item.id);
    node.dataset.designText = '';
    node.textContent = item.kind === 'divider' ? '' : item.text;
    node.style.color = item.color;
    if (item.kind === 'title') node.style.cssText += ';font-size:20px;font-weight:800;padding:6px 2px';
    if (item.kind === 'button') node.style.cssText += `;background:${item.background};color:${item.color};padding:10px 14px;border-radius:12px;text-align:center;font-weight:700;display:block;width:100%`;
    if (item.kind === 'card') node.style.cssText += `;background:${item.background};color:${item.color};padding:14px;border-radius:12px;min-height:64px`;
    if (item.kind === 'image') node.style.cssText += `;border:2px dashed ${item.color};border-radius:12px;padding:24px 8px;text-align:center;min-height:80px`;
    if (item.kind === 'divider') node.style.cssText += `;border:0;border-top:2px solid ${item.color};margin:12px 0`;
    host.appendChild(node);
  });
  editor.innerHTML = designSupremeItems.length ? '<strong class="block text-xs">EDITAR COMPONENTES</strong>' : '<p class="text-[10px] text-gray-500">Adicione um componente para começar a editar.</p>';
  designSupremeItems.forEach(item => {
    const panel = document.createElement('div');
    panel.className = 'rounded-xl border p-2 space-y-2';
    const title = document.createElement('div'); title.className='text-[10px] font-black'; title.textContent = `${designSupremePresets[item.kind].label} #${item.id}`; panel.appendChild(title);
    if (item.kind !== 'divider') {
      const input = document.createElement('textarea'); input.rows=2; input.maxLength=180; input.value=item.text; input.className='w-full rounded-lg border p-2 text-xs'; input.setAttribute('aria-label',`Texto do componente ${item.id}`);
      input.addEventListener('input',()=>{ item.text=input.value; const node=document.querySelector(`[data-design-id="${item.id}"]`); if(node) node.textContent=item.text; }); panel.appendChild(input);
    }
    const colors = document.createElement('div'); colors.className='flex items-center justify-between text-[10px]'; colors.textContent='Cor do componente';
    const color = document.createElement('input'); color.type='color'; color.value=item.color; color.addEventListener('input',()=>{item.color=color.value; const node=document.querySelector(`[data-design-id="${item.id}"]`); if(node) node.style.color=item.color;}); colors.appendChild(color); panel.appendChild(colors);
    if (['button','card'].includes(item.kind)) { const bg=document.createElement('label'); bg.className='flex justify-between items-center text-[10px]'; bg.textContent='Cor de fundo'; const c=document.createElement('input'); c.type='color'; c.value=item.background; c.addEventListener('input',()=>{item.background=c.value; const node=document.querySelector(`[data-design-id="${item.id}"]`); if(node) node.style.backgroundColor=item.background;}); bg.appendChild(c); panel.appendChild(bg); }
    const remove=document.createElement('button'); remove.type='button'; remove.className='text-[10px] font-bold text-rose-600'; remove.textContent='Remover componente'; remove.addEventListener('click',()=>{designSupremeItems=designSupremeItems.filter(x=>x.id!==item.id); renderDesignSupremeItems();}); panel.appendChild(remove);
    editor.appendChild(panel);
  });
}
function resetDesignSupreme() {
  designSupremeColors = { ...designSupremeDefaults }; designSupremeItems=[]; designSupremeNextId=1;
  const host=document.getElementById('design-supreme-components'); if(host) host.innerHTML='<p id="design-supreme-empty" class="text-center text-xs opacity-50 py-16">Sua criação começa aqui...</p>';
  const editor=document.getElementById('design-supreme-editor'); if(editor) editor.innerHTML='<p class="text-[10px] text-gray-500">Quando adicionar um componente, os controles para editar o conteúdo aparecerão aqui.</p>';
  document.querySelectorAll('#modal-body input[type="color"]').forEach(input=>{ if(input.getAttribute('aria-label')==='Fundo da tela suprema') input.value=designSupremeDefaults.background; if(input.getAttribute('aria-label')==='Texto da tela suprema') input.value=designSupremeDefaults.text; });
  updateDesignSupremeColor('background',designSupremeDefaults.background); updateDesignSupremeColor('text',designSupremeDefaults.text);
}
async function completeDesignSupreme() {
  const preview=document.getElementById('design-supreme-preview');
  if(!preview) return;
  try {
    const width=900, padding=48, gap=22; let y=padding;
    const rows=designSupremeItems.map(item=>({ ...item, h:item.kind==='title'?62:item.kind==='text'?58:item.kind==='divider'?24:item.kind==='image'?150:item.kind==='button'?68:110 }));
    const height=Math.max(500, padding*2+rows.reduce((n,r)=>n+r.h+gap,0));
    const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
    let body='';
    rows.forEach(r=>{ const x=padding,w=width-padding*2; if(r.kind==='divider'){body+=`<line x1="${x}" y1="${y+10}" x2="${x+w}" y2="${y+10}" stroke="${r.color}" stroke-width="3"/>`;} else {const fill=['button','card'].includes(r.kind)?r.background:'none'; const radius=r.kind==='button'||r.kind==='card'?18:0; if(fill!=='none') body+=`<rect x="${x}" y="${y}" width="${w}" height="${r.h}" rx="${radius}" fill="${fill}"/>`; if(r.kind==='image') body+=`<rect x="${x}" y="${y}" width="${w}" height="${r.h}" rx="16" fill="none" stroke="${r.color}" stroke-width="3" stroke-dasharray="10 8"/>`; const fs=r.kind==='title'?34:r.kind==='button'?25:22; const ty=y+(r.kind==='title'?42:r.kind==='button'?43:40); body+=`<text x="${x+22}" y="${ty}" font-family="Arial,sans-serif" font-size="${fs}" font-weight="${r.kind==='title'||r.kind==='button'?'700':'400'}" fill="${r.color}">${esc(r.text)}</text>`;} y+=r.h+gap; });
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${designSupremeColors.background}"/>${body}</svg>`;
    const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}); const url=URL.createObjectURL(blob); const img=new Image();
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url;});
    const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=height; const ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0); URL.revokeObjectURL(url);
    const png=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Falha ao criar PNG')), 'image/png'));
    const fileName='minha-criacao-amelias-play.png';
    const file=new File([png],fileName,{type:'image/png'});
    let shared=false;
    if(navigator.share && (!navigator.canShare || navigator.canShare({files:[file]}))) {
      try { await navigator.share({files:[file],title:'Minha criação | Amelias Play',text:'Olha o que criei no Amelias Play!'}); shared=true; }
      catch(shareErr) { if(shareErr?.name==='AbortError') shared=true; else console.warn('Compartilhamento indisponível; oferecendo download.',shareErr); }
    }
    if(!shared) { const downloadUrl=URL.createObjectURL(png); const a=document.createElement('a'); a.href=downloadUrl; a.download=fileName; a.click(); setTimeout(()=>URL.revokeObjectURL(downloadUrl),1500); }
    handleInteractiveChallengeResult(true);
  } catch(err) { console.error('Erro ao exportar criação:',err); showToast('Não foi possível gerar a imagem. Tente novamente.', 'warn'); }
}

// Estado e controles do mini-chefe de criação livre de Design.
const designBossDefaults = { background: '#eee6db', accent: '#4c4e80', text: '#262324' };
let designBossColors = { ...designBossDefaults };
function updateDesignBossColor(kind, value) {
  if (!Object.prototype.hasOwnProperty.call(designBossDefaults, kind) || !/^#[0-9a-f]{6}$/i.test(value)) return;
  designBossColors[kind] = value;
  const preview = document.getElementById('design-boss-preview');
  if (!preview) return;
  preview.style.backgroundColor = designBossColors.background;
  preview.style.color = designBossColors.text;
  preview.style.borderColor = designBossColors.accent;
  preview.querySelectorAll('button, .design-accent').forEach(el => { el.style.backgroundColor = designBossColors.accent; el.style.color = '#ffffff'; });
  preview.querySelectorAll('.design-outline').forEach(el => { el.style.borderColor = designBossColors.accent; });
  // Atualiza os elementos coloridos da prévia sem reconstruir os controles.
  preview.querySelectorAll('div[style*="background:"]').forEach(el => { el.style.backgroundColor = designBossColors.accent; el.style.color = '#ffffff'; });
}
function resetDesignBoss() {
  designBossColors = { ...designBossDefaults };
  document.querySelectorAll('#modal-body input[type="color"]').forEach(input => {
    const key = input.getAttribute('aria-label') === 'Cor do fundo' ? 'background' : input.getAttribute('aria-label') === 'Cor de destaque' ? 'accent' : 'text';
    input.value = designBossColors[key];
  });
  updateDesignBossColor('background', designBossColors.background);
}
function completeDesignBoss() {
  // A atividade é criativa: concluir significa finalizar a própria tentativa, sem gabarito.
  handleInteractiveChallengeResult(true);
}

// --- Handlers dos Desafios Interativos Avaliados ---
function chPickPalette(idx) {
  const p = widgetState.challenge.config.pairs?.[idx];
  const prev = document.getElementById('ch-pal-preview');
  if (!p || !prev) return;
  widgetState.challenge.selectedIndex = idx;
  prev.style.backgroundColor = p.bg;
  prev.style.color = p.fg;
  prev.style.borderStyle = 'solid';
  prev.style.borderColor = p.fg;
  prev.textContent = p.label;
  widgetState.challenge.config.pairs.forEach((_, i) => {
    const btn = document.getElementById(`ch-pal-btn-${i}`);
    if (btn) btn.className = i === idx
      ? 'w-full p-2.5 rounded-xl border-2 border-[#e1345e] bg-rose-50 flex items-center justify-between text-xs font-bold'
      : 'w-full p-2.5 rounded-xl border-2 border-gray-200 bg-white flex items-center justify-between text-xs font-bold';
  });
}

function submitPaletteChallenge() {
  const idx = widgetState.challenge.selectedIndex;
  if (idx === null) { showToast('Toque em uma paleta acima primeiro!', 'warn'); return; }
  const picked = widgetState.challenge.config.pairs[idx];
  handleInteractiveChallengeResult(Boolean(picked?.good));
}

function chToggleBit(b) {
  widgetState.challenge.binaryBits[b] = !widgetState.challenge.binaryBits[b];
  const card = document.getElementById(`ch-bulb-${b}`);
  const isOn = widgetState.challenge.binaryBits[b];
  if (card) {
    card.classList.toggle('is-on', isOn);
    card.querySelector('.state').textContent = isOn ? '1' : '0';
  }
  let sum = 0, code = '';
  widgetState.challenge.config.bits.forEach(bit => {
    const on = widgetState.challenge.binaryBits[bit];
    if (on) sum += bit;
    code += on ? '1' : '0';
  });
  document.getElementById('ch-bin-sum').textContent = sum;
  document.getElementById('ch-bin-code').textContent = code;
  safeSound(isOn ? 'correct' : 'wrong');
}

function submitBinaryChallenge() {
  let sum = 0;
  widgetState.challenge.config.bits.forEach(bit => { if (widgetState.challenge.binaryBits[bit]) sum += bit; });
  handleInteractiveChallengeResult(sum === widgetState.challenge.config.target);
}

function chTogglePromptChip(btn, idx) {
  const list = widgetState.challenge.promptIndices;
  const pos = list.indexOf(idx);
  if (pos === -1) { list.push(idx); btn.classList.add('selected'); }
  else { list.splice(pos, 1); btn.classList.remove('selected'); }

  const zone = document.getElementById('ch-prompt-zone');
  const chips = widgetState.challenge.config.chips;
  zone.innerHTML = list.length === 0
    ? '<span class="text-gray-400 italic text-[11px]">Toque nos blocos certos...</span>'
    : list.map(i => `<span class="inline-block px-2 py-0.5 rounded-md ${chips[i].bad ? 'bg-red-500 text-white' : 'bg-[#4c4e80] text-[#fbd45c]'} text-[10px] font-bold">${escapeHtml(chips[i].text)}</span>`).join(' ');
}

function submitPromptChallenge() {
  const chips = widgetState.challenge.config.chips || [];
  const chosen = widgetState.challenge.promptIndices.map(i => chips[i]);
  const minGood = widgetState.challenge.config.minGood || 3;
  const hasBad = chosen.some(c => c.bad);
  const ok = !hasBad && chosen.length >= minGood;
  handleInteractiveChallengeResult(ok);
}

let programmingBossQueue = [];
let programmingBossRun = false;

function renderProgrammingBossQueue() {
  const zone = document.getElementById('prog-boss-code');
  const count = document.getElementById('prog-boss-count');
  if (!zone) return;
  const cfg = widgetState.challenge.config || {};
  const blocks = cfg.blocks || [];
  if (!programmingBossQueue.length) {
    zone.innerHTML = '<p class="text-[10px] text-gray-400 italic text-center py-4">Adicione os blocos na ordem em que o jogo deve executar.</p>';
  } else {
    zone.innerHTML = programmingBossQueue.map((id, i) => {
      const block = blocks.find(b => b.id === id);
      return `<div class="flex items-center gap-2 p-2 rounded-lg text-white text-[10px] font-bold" style="background:${escapeHtml(block?.color || '#4c4e80')}"><span class="opacity-70">${i + 1}.</span><span class="flex-1">${escapeHtml(block?.label || id)}</span><button type="button" onclick="removeProgrammingBossBlock(${i})" class="px-1.5 py-1 rounded bg-black/15" aria-label="Remover bloco"><i class="fa-solid fa-xmark"></i></button></div>`;
    }).join('');
  }
  if (count) count.textContent = `${programmingBossQueue.length} bloco${programmingBossQueue.length === 1 ? '' : 's'}`;
  blocks.forEach((b, i) => {
    const btn = document.getElementById(`prog-boss-pick-${i}`);
    if (btn) btn.classList.toggle('opacity-40', programmingBossQueue.includes(b.id));
  });
}

function addProgrammingBossBlock(id) {
  if (programmingBossRun || programmingBossQueue.includes(id)) return;
  const block = (widgetState.challenge.config.blocks || []).find(b => b.id === id);
  if (!block) return;
  programmingBossQueue.push(id);
  renderProgrammingBossQueue();
  const fb = document.getElementById('prog-boss-feedback');
  if (fb) fb.textContent = block.description;
  safeSound('correct');
}

function removeProgrammingBossBlock(index) {
  if (programmingBossRun) return;
  programmingBossQueue.splice(index, 1);
  renderProgrammingBossQueue();
}

function resetProgrammingBoss() {
  programmingBossQueue = [];
  programmingBossRun = false;
  renderProgrammingBossQueue();
  const score = document.getElementById('prog-boss-score');
  const status = document.getElementById('prog-boss-status');
  const crystals = document.getElementById('prog-boss-crystals');
  const feedback = document.getElementById('prog-boss-feedback');
  if (score) score.textContent = 'PONTOS: 0 / 3';
  if (status) status.textContent = 'Seu jogo ainda não começou. Monte os blocos e execute!';
  if (crystals) crystals.innerHTML = '<span>💎</span><span>💎</span><span>💎</span>';
  if (feedback) feedback.textContent = 'Dica: comece pelo evento, prepare a variável, crie a repetição e programe a vitória.';
  const player = document.getElementById('prog-boss-player');
  if (player) player.textContent = '🎮';
}

function runProgrammingBoss() {
  if (programmingBossRun) return;
  const cfg = widgetState.challenge.config || {};
  const solution = cfg.solution || [];
  const feedback = document.getElementById('prog-boss-feedback');
  const status = document.getElementById('prog-boss-status');
  const score = document.getElementById('prog-boss-score');
  const crystals = document.getElementById('prog-boss-crystals');
  const player = document.getElementById('prog-boss-player');
  const correct = programmingBossQueue.length === solution.length && programmingBossQueue.every((id, i) => id === solution[i]);
  if (!correct) {
    if (feedback) feedback.textContent = 'O jogo ainda não executa como esperado. Confira a ordem: evento de início, variável zerada, repetição, colisão e condição de vitória. Você pode reorganizar os blocos!';
    if (status) status.textContent = 'O personagem ficou esperando as instruções corretas.';
    safeSound('wrong');
    return;
  }
  programmingBossRun = true;
  const steps = [
    { text: 'Bandeira verde! Nova partida iniciada.', points: 'PONTOS: 0 / 3', remaining: 3, icon: '🚩' },
    { text: 'Variável Pontos zerada. Tudo pronto!', points: 'PONTOS: 0 / 3', remaining: 3, icon: '🧮' },
    { text: 'O loop está verificando as colisões...', points: 'PONTOS: 0 / 3', remaining: 3, icon: '🔁' },
    { text: 'Cristal coletado! Pontos = 1.', points: 'PONTOS: 1 / 3', remaining: 2, icon: '💎' },
    { text: 'Mais um cristal! Pontos = 2.', points: 'PONTOS: 2 / 3', remaining: 1, icon: '💎' },
    { text: 'Terceiro cristal! Pontos = 3. Condição de vitória ativada!', points: 'PONTOS: 3 / 3', remaining: 0, icon: '🏆' }
  ];
  let i = 0;
  const advance = () => {
    const step = steps[i];
    if (!step) {
      if (status) status.textContent = 'JOGO CONCLUÍDO! A lógica funcionou do início à vitória.';
      if (feedback) feedback.textContent = 'Você construiu um jogo completo: evento, variável, repetição, colisão e condição de vitória. Medalha conquistada!';
      safeSound('win');
      handleInteractiveChallengeResult(true);
      return;
    }
    if (status) status.textContent = step.text;
    if (score) score.textContent = step.points;
    if (player) player.textContent = step.icon;
    if (crystals) crystals.innerHTML = Array.from({length:3}, (_, n) => `<span>${n < 3 - step.remaining ? '✨' : '💎'}</span>`).join('');
    i += 1;
    setTimeout(advance, 800);
  };
  if (feedback) feedback.textContent = 'Executando seu programa bloco por bloco...';
  advance();
}

function chAddAlgoStep(idx) {
  const step = widgetState.challenge.config.steps?.[idx];
  if (!step || widgetState.challenge.algoQueue.some(s => s.id === step.id)) return;
  widgetState.challenge.algoQueue.push(step);
  document.getElementById(`ch-algo-btn-${idx}`)?.classList.add('opacity-40');
  document.getElementById('ch-algo-zone').innerHTML = widgetState.challenge.algoQueue
    .map((s, i) => `<div class="p-1.5 px-2 rounded-lg bg-purple-50 text-[#4c4e80] text-[11px] flex items-center gap-2">${i + 1}º → ${widgetState.challenge.config.flowchart ? renderFlowchartShape(s.text, true) : escapeHtml(s.text)}</div>`).join('');
  safeSound('correct');
}

function chResetAlgo() {
  widgetState.challenge.algoQueue = [];
  (widgetState.challenge.config.steps || []).forEach((_, i) => document.getElementById(`ch-algo-btn-${i}`)?.classList.remove('opacity-40'));
  document.getElementById('ch-algo-zone').innerHTML = '<span class="text-gray-400 font-normal italic text-[11px]">Toque na ordem exata...</span>';
}

function submitAlgoChallenge() {
  const steps = widgetState.challenge.config.steps || [];
  const q = widgetState.challenge.algoQueue;
  const ok = q.length === steps.length && q.every((s, idx) => s.order === idx + 1);
  if (!ok) chResetAlgo();
  handleInteractiveChallengeResult(ok);
}

function chSpotPhishing(idx) {
  const items = widgetState.challenge.config.items || [];
  const it = items[idx];
  const btn = document.getElementById(`ch-phish-${idx}`);
  if (!it || !btn || widgetState.challenge.phishingFound.has(idx)) return;

  if (it.bad) {
    widgetState.challenge.phishingFound.add(idx);
    btn.className = 'w-full text-left p-2.5 rounded-xl bg-rose-50 border-2 border-[#e1345e] text-xs font-bold text-[#e1345e]';
    safeSound('correct');
    const totalBad = widgetState.challenge.config.totalBad || items.filter(x => x.bad).length;
    document.getElementById('ch-phish-count').textContent = `${widgetState.challenge.phishingFound.size} / ${totalBad}`;
    if (widgetState.challenge.phishingFound.size === totalBad) {
      setTimeout(() => handleInteractiveChallengeResult(true), 350);
    }
  } else {
    btn.className = 'w-full text-left p-2.5 rounded-xl bg-red-50 border-2 border-red-400 text-xs font-semibold';
    handleInteractiveChallengeResult(false);
  }
}

function chCheckPassword(val) {
  const score = evaluatePasswordScore(val);
  widgetState.challenge.passwordScore = score;
  const meter = document.getElementById('ch-pass-meter');
  if (!meter) return;
  if (score <= 3) {
    meter.textContent = 'Fraca (0.002s)! Misture maiúsculas, números e símbolos!';
    meter.className = 'p-3 rounded-xl bg-red-100 text-xs font-bold text-red-700';
  } else if (score <= 6) {
    meter.textContent = 'Média! Deixe maior (10+ dígitos) e adicione símbolos (!@#).';
    meter.className = 'p-3 rounded-xl bg-amber-100 text-xs font-bold text-amber-800';
  } else {
    meter.textContent = '✓ INVIOLÁVEL (4.800+ anos)! Clique em Testar Escudo!';
    meter.className = 'p-3 rounded-xl bg-emerald-100 text-xs font-bold text-emerald-800';
  }
}

function submitPasswordChallenge() {
  const minScore = widgetState.challenge.config.minScore || 7;
  handleInteractiveChallengeResult(widgetState.challenge.passwordScore >= minScore);
}

function chToggleGate(which) {
  if (which === 'A') widgetState.challenge.gateA = !widgetState.challenge.gateA;
  else widgetState.challenge.gateB = !widgetState.challenge.gateB;

  const val = which === 'A' ? widgetState.challenge.gateA : widgetState.challenge.gateB;
  const label = which === 'A' ? widgetState.challenge.config.labelA : widgetState.challenge.config.labelB;
  const btn = document.getElementById(`ch-gate-${which.toLowerCase()}`);
  btn.className = val
    ? 'p-2.5 rounded-xl bg-emerald-900/50 border-2 border-emerald-400 text-xs font-bold text-white'
    : 'p-2.5 rounded-xl bg-gray-800 border-2 border-gray-600 text-xs font-bold text-gray-300';
  btn.innerHTML = `${escapeHtml(label)}: <span class="${val ? 'text-emerald-300' : 'text-rose-400'}">${val ? 'VERDADEIRO' : 'FALSO'}</span>`;

  const mode = widgetState.challenge.config.mode || 'AND';
  const open = mode === 'AND' ? (widgetState.challenge.gateA && widgetState.challenge.gateB) : (widgetState.challenge.gateA || widgetState.challenge.gateB);
  const st = document.getElementById('ch-gate-status');
  st.className = open
    ? 'p-2.5 rounded-xl bg-emerald-900/60 border border-emerald-400 text-xs font-heading font-black text-emerald-200'
    : 'p-2.5 rounded-xl bg-rose-900/50 border border-rose-500 text-xs font-heading font-black text-rose-200';
  st.innerHTML = open ? '<i class="fa-solid fa-lock-open mr-1"></i> PORTA ABERTA!' : '<i class="fa-solid fa-lock mr-1"></i> PORTA TRANCADA';
  safeSound(open ? 'correct' : 'wrong');
}

function submitLogicDoorChallenge() {
  const mode = widgetState.challenge.config.mode || 'AND';
  const wantOpen = widgetState.challenge.config.targetOpen !== false;
  const isOpen = mode === 'AND' ? (widgetState.challenge.gateA && widgetState.challenge.gateB) : (widgetState.challenge.gateA || widgetState.challenge.gateB);
  handleInteractiveChallengeResult(isOpen === wantOpen);
}

function submitCodeFixChallenge(btn, isBug) {
  if (isBug) {
    btn.className = 'w-full text-left p-2.5 rounded-lg bg-emerald-900/60 text-emerald-200 border border-emerald-400 flex gap-2';
  } else {
    btn.className = 'w-full text-left p-2.5 rounded-lg bg-rose-900/50 text-rose-200 border border-rose-500 flex gap-2';
  }
  handleInteractiveChallengeResult(isBug);
}

function chFixUiBug(idx) {
  if (widgetState.challenge.uiFixed.has(idx)) return;
  const bugs = widgetState.challenge.config.bugs || [];
  const bug = bugs[idx];
  const slot = document.getElementById(`ch-uibug-${idx}`);
  if (!bug || !slot) return;

  widgetState.challenge.uiFixed.add(idx);
  slot.innerHTML = bug.fixedHtml;
  safeSound('correct');
  document.getElementById('ch-uifix-count').textContent = `${widgetState.challenge.uiFixed.size} / ${bugs.length} CORRIGIDOS`;
  if (widgetState.challenge.uiFixed.size === bugs.length) {
    setTimeout(() => handleInteractiveChallengeResult(true), 350);
  }
}

function chMutateVar(op) {
  if (op === 'reset') widgetState.challenge.varValue = 0;
  else if (op === 'add1') widgetState.challenge.varValue += 1;
  else if (op === 'add10') widgetState.challenge.varValue += 10;
  document.getElementById('ch-var-val').textContent = widgetState.challenge.varValue;
  safeSound('correct');
}

function submitVariableChallenge() {
  handleInteractiveChallengeResult(widgetState.challenge.varValue === widgetState.challenge.config.targetVal);
}

function _syncChallengeArrayView() {
  const slots = document.getElementById('ch-arr-slots');
  if (!slots) return;
  slots.innerHTML = widgetState.challenge.arrayItems.length === 0
    ? '<p class="text-[11px] text-gray-400 italic text-center py-2">Mochila vazia [ ]</p>'
    : widgetState.challenge.arrayItems.map((it, idx) => `<div class="p-2 px-3 rounded-xl bg-white border border-purple-200 flex items-center justify-between text-xs font-bold"><span class="font-mono text-[#e1345e]">mochila[${idx}]</span><span class="text-[#4c4e80]">${escapeHtml(it)}</span></div>`).join('');
  const len = document.getElementById('ch-arr-len');
  if (len) len.textContent = `length: ${widgetState.challenge.arrayItems.length}`;
  const feedback = document.getElementById('ch-arr-feedback');
  if (feedback) feedback.textContent = widgetState.challenge.arrayLastAction || '';
}

function chPushArray(idx) {
  const opts = widgetState.challenge.config.options || ['Escudo', 'Estrela', 'Gema'];
  if (widgetState.challenge.arrayItems.length >= 5) return;
  if (widgetState.challenge.arrayItems.length >= 5) {
    widgetState.challenge.arrayLastAction = 'A mochila atingiu o limite de 5 itens. Retire um com pop() antes de adicionar outro.';
  } else {
    const item = opts[idx];
    widgetState.challenge.arrayItems.push(item);
    widgetState.challenge.arrayLastAction = `push() adicionou “${item}” ao final da lista.`;
    safeSound('correct');
  }
  _syncChallengeArrayView();
}

function chPopArray() {
  if (widgetState.challenge.arrayItems.length === 0) {
    widgetState.challenge.arrayLastAction = 'A mochila já está vazia. Não há item para retirar.';
  } else {
    const removed = widgetState.challenge.arrayItems.pop();
    widgetState.challenge.arrayLastAction = `pop() retirou “${removed}”, o último item da lista.`;
    safeSound('correct');
  }
  _syncChallengeArrayView();
}

function submitArrayChallenge() {
  const cfg = widgetState.challenge.config;
  const items = widgetState.challenge.arrayItems;
  const hasItem = !cfg.mustInclude || items.includes(cfg.mustInclude);
  const okLen = !cfg.targetLength || items.length === cfg.targetLength;
  handleInteractiveChallengeResult(hasItem && okLen);
}

function chUpdateCipher(shiftStr) {
  const shift = parseInt(shiftStr, 10);
  widgetState.challenge.cipherShift = shift;
  document.getElementById('ch-cipher-k').textContent = `+${shift}`;
  document.getElementById('ch-cipher-out').textContent = applyCaesarShift(widgetState.challenge.config.plain || 'OI', shift);
}

function submitCipherChallenge() {
  handleInteractiveChallengeResult(widgetState.challenge.cipherShift === widgetState.challenge.config.targetShift);
}