/**
 * ==========================================================================
 * AMELIAS PLAY | BANCO MESTRE DAS 5 JORNADAS (100 FASES COMPLETAS)
 * Identidade: Amelias em Tech (por Paula Luiza)
 * Estrutura: 5 Áreas x 4 Capítulos x 5 Fases = 100 Fases
 * ==========================================================================
 */

const journeysData = {
  // ========================================================================
  // 1. JORNADA DE DESIGN: A ESTÉTICA DA WEB (20 FASES)
  // ========================================================================
  design: {
    id: "design",
    title: "A Estética da Web",
    subtitle: "Cores, Interfaces, UI e UX",
    color: "#e1345e",
    icon: "fa-palette",
    chapters: [
      {
        id: "d_cap1",
        title: "Capítulo 1: O Olho de Designer",
        levels: [
          {
            id: "d1",
            num: 1,
            title: "O Que é Design de Apps?",
            concept: {
              title: "Design não é só deixar bonito!",
              text: "No mundo tech, design é sobre <strong>resolver problemas e acolher pessoas</strong>. Uma tela bem desenhada ajuda a usuária a encontrar o que quer sem passar raiva ou ficar perdida.",
              widget: "color_wheel",
              notebookEntry: {
                title: "O Papel do Design",
                summary: "Design digital une usabilidade e estética. Se um app é lindo mas ninguém sabe onde clicar, o design falhou."
              }
            },
            challenge: {
              instruction: "Qual é a missão primordial de uma designer de aplicativos?",
              options: [
                { text: "Tornar o aplicativo fácil, claro e agradável de usar.", correct: true },
                { text: "Apenas escolher as cores que combinam com seu quarto.", correct: false },
                { text: "Trocar as peças físicas quebradas do celular.", correct: false }
              ],
              explanation: "Perfeito! Design de produto digital une utilidade, empatia e estética."
            }
          },
          {
            id: "d2",
            num: 2,
            title: "O Teste do Contraste",
            concept: {
              title: "Seus olhos agradecem o contraste!",
              text: "Contraste é a diferença de luz entre o texto e o fundo. Se você colocar um texto amarelo claro em um fundo branco, ninguém consegue ler, especialmente sob o sol!",
              widget: "color_wheel",
              notebookEntry: {
                title: "A Regra do Contraste",
                summary: "Texto escuro pede fundo claro. Texto claro pede fundo escuro. Contraste alto garante acessibilidade para todas as pessoas."
              }
            },
            challenge: {
              instruction: "Qual destas combinações possui o melhor contraste visual para leitura?",
              options: [
                { text: "Fundo Branco com Letras em Amarelo Pastel", correct: false },
                { text: "Fundo Roxo Escuro com Texto Amarelo Vibrante (Estilo Amelias!)", correct: true },
                { text: "Fundo Cinza Claro com Letras Brancas", correct: false }
              ],
              explanation: "O Roxo e o Amarelo do Amelias em Tech foram pensados justamente para terem contraste máximo e leitura nítida!"
            }
          },
          {
            id: "d3",
            num: 3,
            title: "Psicologia das Cores",
            concept: {
              title: "As cores conversam em silêncio com o cérebro",
              text: "Apps de comida usam vermelho e amarelo para despertar fome e pressa. Já bancos e redes sociais profissionais usam azul e roxo para passar <strong>confiança, calma e inteligência</strong>.",
              widget: "color_wheel",
              notebookEntry: {
                title: "Psicologia das Cores",
                summary: "Cores geram sentimentos imediatos: Roxo/Azul para confiança e tech; Vermelho/Rosa para energia e atenção; Verde para saúde e calma."
              }
            },
            challenge: {
              q: "Por que aplicativos de tecnologia e bancos adoram tons de Roxo e Azul?",
              options: [
                { text: "Porque transmitem estabilidade, segurança e sofisticação.", correct: true },
                { text: "Porque a internet só aceita essas cores.", correct: false },
                { text: "Porque foram as únicas cores que sobraram.", correct: false }
              ],
              explanation: "Exatamente! As cores criam emoções instantâneas antes mesmo da primeira leitura."
            }
          },
          {
            id: "d4",
            num: 4,
            title: "O Círculo Cromático",
            concept: {
              title: "Os opostos que se atraem!",
              text: "O círculo cromático organiza todas as cores. Cores que ficam exatamente em lados opostos são chamadas de <strong>Complementares</strong>. Elas criam energia e destaque imediato.",
              widget: "color_wheel",
              notebookEntry: {
                title: "Harmonia Complementar",
                summary: "Cores opostas no círculo cromático (como Roxo e Amarelo) geram alto contraste e vibração visual harmônica."
              }
            },
            challenge: {
              instruction: "Cores opostas no círculo cromático são conhecidas como:",
              options: [
                { text: "Cores Complementares (alto contraste e vibração)", correct: true },
                { text: "Cores Monocromáticas", correct: false },
                { text: "Cores Invisíveis", correct: false }
              ],
              explanation: "Roxo e Amarelo são complementares perfeitas. É por isso que o Amelias tem tanto impacto visual!"
            }
          },
          {
            id: "d5",
            num: 5,
            title: "Tipografia & Mensagem",
            concept: {
              title: "O formato da letra muda a conversa",
              text: "Fontes sem serifa (aquelas retinhas, sem pezinhos nos cantos, como Montserrat) transmitem modernidade e são muito mais fáceis de ler nas telas de celular.",
              widget: "",
              notebookEntry: {
                title: "Tipografia em Telas",
                summary: "Fontes sem serifa (sans-serif) garantem leitura limpa, ágil e moderna em telas pequenas."
              }
            },
            challenge: {
              instruction: "Para um app moderno de celular, qual tipografia é a mais indicada?",
              options: [
                { text: "Letras góticas medievais cheias de curvas difíceis.", correct: false },
                { text: "Fontes sem serifa: limpas, geométricas e legíveis em telas pequenas.", correct: true },
                { text: "Letras tremidas de filme de terror.", correct: false }
              ],
              explanation: "Mandou bem! O Amelias Play usa fontes sem serifa pela leveza e clareza!"
            }
          }
        ]
      },
      {
        id: "d_cap2",
        title: "Capítulo 2: Componentes de um App",
        levels: [
          {
            id: "d6",
            num: 6,
            title: "Anatomia do Botão",
            concept: {
              title: "O convite para o toque!",
              text: "Um botão profissional precisa de três coisas: <strong>Área de Toque Confortável</strong> (mínimo 44 pixels), <strong>Feedback Visual</strong> (o botão afunda ou brilha ao tocar) e <strong>Texto de Ação Claro</strong>.",
              widget: "button_sandbox",
              notebookEntry: {
                title: "Botões de Ação (CTA)",
                summary: "Botões principais devem ser o elemento mais visível da tela, com verbo claro de ação."
              }
            },
            challenge: {
              instruction: "Qual característica define o botão de ação principal (Call to Action) ideal?",
              options: [
                { text: "Destaque visual nítido e texto direto de ação (ex: 'COMEÇAR AGORA').", correct: true },
                { text: "Ser transparente e ficar escondido atrás de um texto longo.", correct: false },
                { text: "Ter um parágrafo de 50 linhas dentro dele.", correct: false }
              ],
              explanation: "Isso aí! Sem enrolação: a usuária precisa saber o próximo passo em menos de 1 segundo."
            }
          },
          {
            id: "d7",
            num: 7,
            title: "Ícones Universais",
            concept: {
              title: "A linguagem sem fronteiras",
              text: "Se você abrir um app no Japão, mesmo sem saber japonês, você sabe que a lupa é 'Buscar', a casinha é 'Home' e a engrenagem é 'Configurações'. Isso são ícones universais.",
              widget: "",
              notebookEntry: {
                title: "Ícones Universais",
                summary: "Símbolos consolidados reduzem a barreira de idioma e aceleram o uso intuitivo de qualquer software."
              }
            },
            challenge: {
              instruction: "Qual símbolo é adotado no mundo todo para indicar 'Pesquisar' ou 'Buscar'?",
              options: [
                { text: "Uma Chave de Fenda", correct: false },
                { text: "Um Avião de Papel", correct: false },
                { text: "Uma Lupa", correct: true }
              ],
              explanation: "Corretíssimo! A lupa é o padrão mundial consolidado."
            }
          },
          {
            id: "d8",
            num: 8,
            title: "Espaçamento e Respiro",
            concept: {
              title: "O vazio que organiza tudo",
              text: "Em design, o espaço em branco (ou 'respiro') não é espaço perdido. É o que separa as ideias e impede que a tela pareça uma caixa de brinquedos bagunçada.",
              widget: "",
              notebookEntry: {
                title: "Espaço em Branco (Whitespace)",
                summary: "Espaçamentos adequados dão elegância, reduzem o cansaço visual e organizam a hierarquia da tela."
              }
            },
            challenge: {
              instruction: "O que acontece quando entupimos a tela de informações sem nenhum espaço vazio?",
              options: [
                { text: "O aplicativo ganha mais memória no telefone.", correct: false },
                { text: "Causa cansaço visual e a usuária fica perdida sem saber onde olhar.", correct: true },
                { text: "O celular carrega a bateria sozinho.", correct: false }
              ],
              explanation: "Respiro é elegância, foco e usabilidade!"
            }
          },
          {
            id: "d9",
            num: 9,
            title: "Modo Escuro (Dark Mode)",
            concept: {
              title: "Amigo da bateria e dos olhos",
              text: "Em telas OLED, os pixels pretos ficam literalmente desligados. Isso poupa bateria e diminui a agressão da luz branca quando você usa o celular à noite no escuro.",
              widget: "",
              notebookEntry: {
                title: "Vantagens do Dark Mode",
                summary: "Reduz o cansaço dos olhos em ambientes escuros e poupa bateria desligando pixels pretos em telas OLED."
              }
            },
            challenge: {
              instruction: "Qual é uma vantagem técnica real de interfaces com Modo Escuro?",
              options: [
                { text: "Deixa a internet mais rápida automaticamente.", correct: false },
                { text: "Economia de bateria em telas modernas e menor fadiga ocular à noite.", correct: true },
                { text: "Impede que o celular caia no chão.", correct: false }
              ],
              explanation: "Exatamente! Pixels pretos em telas OLED são luzes apagadas."
            }
          },
          {
            id: "d10",
            num: 10,
            isBoss: true,
            title: "Mini-Chefe: Caça ao Bug Visual",
            concept: {
              title: "A prova de fogo da designer!",
              text: "Chegou a hora de provar que você não é apenas uma usuária, mas uma avaliadora crítica de produtos digitais com olhar afiado.",
              widget: "",
              notebookEntry: {
                title: "Auditoria Visual",
                summary: "Checar contraste, tamanho de toque e hierarquia visual antes de lançar qualquer produto digital."
              }
            },
            challenge: {
              instruction: "Uma designer colocou letras cinzas sobre fundo branco e botões minúsculos no cantinho superior. Qual é a sua avaliação?",
              options: [
                { text: "Perfeito, quanto mais difícil de clicar, mais moderno é o design.", correct: false },
                { text: "Péssimo: contraste insuficiente e botões fora do alcance confortável do polegar.", correct: true }
              ],
              explanation: "VITÓRIA NO MINI-CHEFE! Você pensa na zona do polegar e na acessibilidade real!"
            }
          }
        ]
      },
      {
        id: "d_cap3",
        title: "Capítulo 3: UX - A Experiência da Usuária",
        levels: [
          {
            id: "d11",
            num: 11,
            title: "UI versus UX",
            concept: {
              title: "A dupla dinâmica da tecnologia",
              text: "<strong>UI (User Interface)</strong> é o que você vê: as cores, os botões, os ícones. <strong>UX (User Experience)</strong> é o que você sente: foi fácil? Foi rápido? Deu vontade de voltar?",
              widget: "",
              notebookEntry: {
                title: "UI vs UX",
                summary: "UI é a aparência e estética. UX é o sentimento, a usabilidade e a fluidez ao navegar."
              }
            },
            challenge: {
              instruction: "Um aplicativo de música com visual deslumbrante que trava toda vez que você aperta o 'Play' tem:",
              options: [
                { text: "Bom UI (aparência linda), mas péssimo UX (experiência frustrante).", correct: true },
                { text: "Bom UX, mas UI quebrado.", correct: false }
              ],
              explanation: "Na mosca! Beleza sem utilidade não sobrevive no mercado de apps."
            }
          },
          {
            id: "d12",
            num: 12,
            title: "Acessibilidade Universal",
            concept: {
              title: "Ninguém fica de fora!",
              text: "Mais de 1 bilhão de pessoas no mundo têm alguma deficiência. Designers conscientes incluem descrições de imagens (alt text) para quem não enxerga e legendas para quem não ouve.",
              widget: "",
              notebookEntry: {
                title: "Acessibilidade (a11y)",
                summary: "Desenhar pensando em leitores de tela, contrastes para daltonismo e legendas garante que todos possam usar a web."
              }
            },
            challenge: {
              instruction: "Como pessoas com deficiência visual conseguem navegar no celular?",
              options: [
                { text: "Usando leitores de tela que vocalizam o conteúdo e os botões em áudio.", correct: true },
                { text: "Elas não conseguem usar celulares modernos.", correct: false }
              ],
              explanation: "Muito bem! O design inclusivo garante independência para todas as pessoas."
            }
          },
          {
            id: "d13",
            num: 13,
            title: "A Regra dos 3 Cliques",
            concept: {
              title: "Tempo é o bem mais precioso",
              text: "Se uma pessoa precisa clicar mais de 3 ou 4 vezes para encontrar uma informação básica, o nível de frustração sobe e ela desinstala o aplicativo.",
              widget: "",
              notebookEntry: {
                title: "Regra dos 3 Cliques",
                summary: "Caminhos curtos e diretos evitam a desistência e tornam o produto agradável."
              }
            },
            challenge: {
              instruction: "O que prega a regra dos 3 cliques na arquitetura de informação?",
              options: [
                { text: "A usuária deve conseguir chegar ao objetivo em até 3 toques na tela.", correct: true },
                { text: "Você deve clicar 3 vezes seguidas no botão para ele funcionar.", correct: false }
              ],
              explanation: "Isso aí! Simplicidade de fluxo é a chave do sucesso de grandes startups."
            }
          },
          {
            id: "d14",
            num: 14,
            title: "Wireframes (O Esqueleto)",
            concept: {
              title: "Primeiro a planta, depois a pintura",
              text: "Antes de gastar horas escolhendo paletas de cores, designers fazem o <strong>wireframe</strong>: desenhos rápidos em preto e branco só com caixas e linhas para testar o fluxo das telas.",
              widget: "",
              notebookEntry: {
                title: "Wireframes",
                summary: "Esboços estruturais em preto e branco para planejar hierarquia antes de colocar cores e imagens."
              }
            },
            challenge: {
              instruction: "Por que começamos o design de um app com wireframes simples em preto e branco?",
              options: [
                { text: "Porque computadores não suportam cores nos rascunhos.", correct: false },
                { text: "Para focar na estrutura e no posicionamento das funções sem distrações visuais.", correct: true }
              ],
              explanation: "Certíssimo! É exatamente o que você fez no caderno de fábrica de aplicativos!"
            }
          },
          {
            id: "d15",
            num: 15,
            title: "Micro-interações",
            concept: {
              title: "A mágica do feedback imediato",
              text: "Aquele sonzinho sutil de 'click', a vibração suave ao curtir ou a barrinha que enche confirmam que a máquina te ouviu.",
              widget: "",
              notebookEntry: {
                title: "Micro-interações",
                summary: "Pequenas animações e sons que confirmam que a ação da usuária foi registrada com sucesso."
              }
            },
            challenge: {
              instruction: "Quando você envia uma mensagem e aparece um 'check' duplo cinza que vira azul, isso é:",
              options: [
                { text: "Uma micro-interação que comunica visualmente o status da sua ação.", correct: true },
                { text: "Um erro no chip da sua operadora.", correct: false }
              ],
              explanation: "Perfeito! Comunicação visual constante elimina a ansiedade de quem usa."
            }
          }
        ]
      },
      {
        id: "d_cap4",
        title: "Capítulo 4: Maestria em Interfaces",
        levels: [
          {
            id: "d16",
            num: 16,
            title: "Telas de Boas-Vindas (Onboarding)",
            concept: {
              title: "A primeira impressão é a que fica",
              text: "O onboarding são aquelas 2 ou 3 telinhas iniciais que explicam o que o app faz antes de pedir o cadastro. Se for confuso, a pessoa fecha e nunca mais abre.",
              widget: "",
              notebookEntry: {
                title: "Onboarding Eficaz",
                summary: "Apresentar a proposta de valor do produto nos primeiros 5 segundos de forma acolhedora e direta."
              }
            },
            challenge: {
              instruction: "Qual é o segredo de um onboarding inesquecível?",
              options: [
                { text: "Explicar o benefício principal em poucas palavras com visual encantador.", correct: true },
                { text: "Exigir preenchimento de um contrato burocrático de 40 páginas.", correct: false }
              ],
              explanation: "Show! Menos atrito significa mais garotas apaixonadas pelo produto."
            }
          },
          {
            id: "d17",
            num: 17,
            title: "Design Responsivo",
            concept: {
              title: "Líquido como água",
              text: "Design responsivo é a técnica que faz o mesmo site ou app se reorganizar sozinho para ficar perfeito em uma tela de TV, num tablet ou num celular de tela pequena.",
              widget: "",
              notebookEntry: {
                title: "Design Responsivo",
                summary: "Layouts flexíveis que adaptam colunas, botões e imagens automaticamente a qualquer tela."
              }
            },
            challenge: {
              instruction: "Um layout verdadeiramente responsivo é aquele que:",
              options: [
                { text: "Funciona exclusivamente no computador mais caro da loja.", correct: false },
                { text: "Adapta tamanhos de fonte, colunas e imagens para qualquer tamanho de tela.", correct: true }
              ],
              explanation: "Mandou bem! O site do Amelias em Tech foi construído exatamente assim!"
            }
          },
          {
            id: "d18",
            num: 18,
            title: "Padrões Escuros (Dark Patterns)",
            concept: {
              title: "Designers do bem combatem armadilhas",
              text: "Sabe aquele botão gigante e verde escrito 'SIM, QUERO ASSINAR' e um botão cinza minúsculo quase invisível escrito 'cancelar'? Isso é um Dark Pattern, uma armadilha antiética.",
              widget: "",
              notebookEntry: {
                title: "Ética no Design",
                summary: "Repudiar Dark Patterns que manipulam a usuária e priorizar transparência e liberdade de escolha."
              }
            },
            challenge: {
              instruction: "O que caracteriza um Dark Pattern no design?",
              options: [
                { text: "Um truque visual feito de propósito para induzir a usuária ao erro ou a gastar dinheiro.", correct: true },
                { text: "Um modo noturno para quem gosta de astronomia.", correct: false }
              ],
              explanation: "Ética no design é o selo de honra de uma verdadeira desenvolvedora!"
            }
          },
          {
            id: "d19",
            num: 19,
            title: "Design System",
            concept: {
              title: "A fábrica de padrões",
              text: "Grandes empresas como Nubank e Spotify criam bibliotecas com suas cores, botões e ícones oficiais para que 200 programadores diferentes construam telas com a mesmíssima cara.",
              widget: "",
              notebookEntry: {
                title: "Design System",
                summary: "Guia de estilo e conjunto de componentes reutilizáveis que garantem consistência visual global."
              }
            },
            challenge: {
              instruction: "Para que serve um Design System em um time de tecnologia?",
              options: [
                { text: "Controlar o horário de almoço de quem programa.", correct: false },
                { text: "Garantir que todas as telas usem os mesmos componentes, cores e padrões visuais.", correct: true }
              ],
              explanation: "Perfeito! A paleta e os botões 3D do Amelias Play formam o nosso Design System!"
            }
          },
          {
            id: "d20",
            num: 20,
            isBoss: true,
            title: "CHEFE SUPREMO: O App das Amelias",
            concept: {
              title: "A consagração da Arquiteta de UI/UX!",
              text: "Você percorreu todos os segredos do design digital: contraste, tipografia, psicologia das cores, acessibilidade e experiência da usuária.",
              widget: "",
              notebookEntry: {
                title: "Mestrado em UI/UX",
                summary: "Domínio completo de contraste, anatomia de botões, usabilidade e design inclusivo."
              }
            },
            challenge: {
              instruction: "Você foi encarregada de liderar a criação do novo app social do Amelias. Qual conjunto de decisões define sua postura sênior?",
              options: [
                { text: "Texto vermelho sobre verde com 30 botões espalhados sem rótulo ou hierarquia.", correct: false },
                { text: "Paleta Roxo e Amarelo com alto contraste, botões na zona do polegar, navegação simples e acessibilidade inclusiva.", correct: true }
              ],
              explanation: "VITÓRIA HISTÓRICA! Você zerou o Mundo de Design e desbloqueou a Insígnia Lendária: Arquiteta de UI/UX!"
            }
          }
        ]
      }
    ]
  },

  // ========================================================================
  // 2. JORNADA DE IA: COMANDANDO ROBÔS (20 FASES)
  // ========================================================================
  ia: {
    id: "ia",
    title: "Comandando Robôs",
    subtitle: "Prompts Mágicos, Machine Learning e IA Generativa",
    color: "#4c4e80",
    icon: "fa-robot",
    chapters: [
      {
        id: "ia_cap1",
        title: "Capítulo 1: O Que é IA de Verdade?",
        levels: [
          {
            id: "ia1",
            num: 1,
            title: "Mágica ou Estatística?",
            concept: {
              title: "Desvendando o cérebro das máquinas",
              text: "A Inteligência Artificial não tem sentimentos nem consciência. Ela é matemática avançada procurando <strong>padrões</strong> em bilhões de textos e fotos que seres humanos criaram.",
              widget: "prompt_lab",
              notebookEntry: {
                title: "Como a IA Aprende",
                summary: "IA reconhece padrões em volumes maciços de dados de treinamento. Não é mágica, é cálculo estatístico."
              }
            },
            challenge: {
              instruction: "Como um modelo de IA aprende a reconhecer um gato em uma foto?",
              options: [
                { text: "Ela conversa com os gatos no mundo real.", correct: false },
                { text: "Analisando milhões de fotos com exemplos e calculando padrões visuais.", correct: true }
              ],
              explanation: "Exatamente! Reconhecimento de padrões estatísticos em escala gigantesca."
            }
          },
          {
            id: "ia2",
            num: 2,
            title: "IA Tradicional vs Generativa",
            concept: {
              title: "A revolução da criação",
              text: "A IA tradicional apenas <strong>classifica</strong> (ex: 'isso é um e-mail falso'). A <strong>IA Generativa</strong> vai além: ela <strong>CRIA</strong> algo inédito (escreve poemas, gera imagens e digita códigos).",
              widget: "",
              notebookEntry: {
                title: "IA Generativa",
                summary: "Modelos capazes de produzir novos dados (áudio, texto, código, arte) a partir de descrições em linguagem natural."
              }
            },
            challenge: {
              instruction: "Qual é a habilidade especial que diferencia a IA Generativa das IAs antigas?",
              options: [
                { text: "Criar conteúdos totalmente novos a partir de instruções em texto.", correct: true },
                { text: "Apenas somar números como uma calculadora comum.", correct: false }
              ],
              explanation: "Perfeito! Ferramentas como ChatGPT e Lovable geram materiais inéditos em segundos."
            }
          },
          {
            id: "ia3",
            num: 3,
            title: "Filtros e Visão Computacional",
            concept: {
              title: "Olhos digitais atentos",
              text: "A Visão Computacional é o ramo da IA que ensina a máquina a 'enxergar'. É ela que mapeia o contorno do seu rosto para encaixar a maquiagem virtual do TikTok com precisão.",
              widget: "",
              notebookEntry: {
                title: "Visão Computacional",
                summary: "Técnicas que ensinam computadores a extrair coordenadas e significado de imagens e vídeos em tempo real."
              }
            },
            challenge: {
              instruction: "Como um filtro do Instagram sabe onde aplicar o batom ou os óculos no seu rosto?",
              options: [
                { text: "Mapeando coordenadas e pontos anatômicos do rosto pela câmera em tempo real.", correct: true },
                { text: "Adivinhando a posição na sorte absoluta.", correct: false }
              ],
              explanation: "Show! Esse mapeamento facial de dezenas de pontos é pura visão computacional."
            }
          },
          {
            id: "ia4",
            num: 4,
            title: "Dados de Treinamento",
            concept: {
              title: "Você é o que você come... a IA também!",
              text: "Se você treinar uma IA mostrando apenas fotos de carros pretos, ela nunca saberá o que é um carro amarelo. A inteligência do robô é limitada pela qualidade dos dados que ele consumiu.",
              widget: "",
              notebookEntry: {
                title: "Dados de Treinamento",
                summary: "A qualidade, pluralidade e riqueza da base de dados determinam os limites do modelo inteligente."
              }
            },
            challenge: {
              instruction: "O que acontece se uma IA for alimentada apenas com textos antigos do século XIX?",
              options: [
                { text: "Ela terá uma visão de mundo desatualizada e cheia de preconceitos daquela época.", correct: true },
                { text: "Ela se tornará magicamente sábia sobre o futuro moderno.", correct: false }
              ],
              explanation: "Na mosca! Por isso diversidade na equipe que treina a IA é fundamental."
            }
          },
          {
            id: "ia5",
            num: 5,
            title: "O Perigo da Alucinação",
            concept: {
              title: "Quando o robô mente com pose de sábio",
              text: "Às vezes a IA não sabe a resposta, mas em vez de dizer 'não sei', ela inventa uma mentira perfeita com palavras difíceis. Na tecnologia, chamamos isso de <strong>Alucinação</strong>.",
              widget: "",
              notebookEntry: {
                title: "Alucinações de IA",
                summary: "Erros convincentes criados por modelos generativos. A verificação humana de fontes é sempre obrigatória."
              }
            },
            challenge: {
              instruction: "O que é uma 'Alucinação' de uma ferramenta de IA?",
              options: [
                { text: "Inventar dados, fatos ou códigos falsos com aparência de verdade absoluta.", correct: true },
                { text: "Quando o celular treme e esquenta a bateria.", correct: false }
              ],
              explanation: "Certíssimo! A supervisão e o pensamento crítico humano são insubstituíveis."
            }
          }
        ]
      },
      {
        id: "ia_cap2",
        title: "Capítulo 2: A Arte do Prompt",
        levels: [
          {
            id: "ia6",
            num: 6,
            title: "A Fórmula do Prompt Perfeito",
            concept: {
              title: "A ordem que gera milagres",
              text: "Um prompt profissional tem 4 partes: <strong>Papel</strong> (quem a IA é) + <strong>Tarefa</strong> (o que fazer) + <strong>Estilo</strong> (como deve ser o visual) + <strong>Restrições</strong> (o que não fazer).",
              widget: "prompt_lab",
              notebookEntry: {
                title: "Anatomia do Prompt",
                summary: "Papel + Ação + Estilo Visual + Parâmetros de Saída eliminam a ambiguidade da IA."
              }
            },
            challenge: {
              instruction: "Qual destes comandos trará o resultado mais profissional da IA?",
              options: [
                { text: "'Desenha uma flor bonita aí rapidão.'", correct: false },
                { text: "'Atue como ilustradora profissional e crie o logo vetorial de um girassol em flat design com paleta roxa e amarela.'", correct: true }
              ],
              explanation: "A clareza técnica e as referências de estilo eliminam a incerteza da IA."
            }
          },
          {
            id: "ia7",
            num: 7,
            title: "Engenharia Reversa de Imagens",
            concept: {
              title: "Descobrindo o segredo dos outros",
              text: "Ao olhar uma imagem gerada por IA que você achou linda, tente decifrar os ingredientes: qual é a iluminação? Qual é a lente de câmera? Qual é o estilo artístico (aquarela, 3D, pixel art)?",
              widget: "",
              notebookEntry: {
                title: "Engenharia Reversa Visual",
                summary: "Analisar texturas, luzes e lentes permite reconstruir os comandos que geraram imagens de sucesso."
              }
            },
            challenge: {
              instruction: "Para fazer a IA gerar uma imagem hiper-realista, quais termos ajudam mais?",
              options: [
                { text: "Escrever a palavra 'legal' 50 vezes seguidas.", correct: false },
                { text: "Termos fotográficos reais como: 'iluminação suave de estúdio, lente 85mm, foco nítido'.", correct: true }
              ],
              explanation: "Muito bem! O vocabulário de artes e fotografia guia o modelo com exatidão."
            }
          },
          {
            id: "ia8",
            num: 8,
            title: "Temperatura e Criatividade",
            concept: {
              title: "Controlando a ousadia da máquina",
              text: "Nas configurações de IA, o parâmetro 'Temperatura' controla o risco: temperatura baixa (0.2) gera respostas exatas e sem imaginação; temperatura alta (0.9) solta a imaginação poética.",
              widget: "",
              notebookEntry: {
                title: "Temperatura de IA",
                summary: "Baixa temperatura para códigos e cálculos (precisão). Alta temperatura para histórias e ideias (criatividade)."
              }
            },
            challenge: {
              instruction: "Se você estiver usando a IA para escrever um código sem erros de sintaxe, o ideal é usar:",
              options: [
                { text: "Temperatura máxima com explosão de ideias aleatórias.", correct: false },
                { text: "Temperatura baixa (mais precisa, lógica e sem invenções).", correct: true }
              ],
              explanation: "Exatamente! Código exige lógica estrita, não devaneios poéticos."
            }
          },
          {
            id: "ia9",
            num: 9,
            title: "Personas de IA",
            concept: {
              title: "Defina quem está falando",
              text: "Quando você diz para a IA: 'Você é a Paula Luiza, mentora de tecnologia carinhosa e paciente com meninas iniciantes', as palavras escolhidas pelo robô mudam da água para o vinho.",
              widget: "",
              notebookEntry: {
                title: "Personas em Prompts",
                summary: "Atribuir um papel à IA define o tom de voz, o vocabulário e a profundidade pedagógica."
              }
            },
            challenge: {
              instruction: "Por que atribuir uma 'Persona' no início do chat melhora as respostas?",
              options: [
                { text: "Porque seleciona a base de vocabulário e a atitude mais adequada para a situação.", correct: true },
                { text: "Porque a IA fica com medo de responder errado se achar que é uma chefe.", correct: false }
              ],
              explanation: "Show! Contexto humano transforma textos frios em diálogos educativos."
            }
          },
          {
            id: "ia10",
            num: 10,
            isBoss: true,
            title: "Mini-Chefe: O Duelo de Prompts",
            concept: {
              title: "A prova da mestra de comandos!",
              text: "Você precisa resumir uma matéria longa de história para estudar no ônibus antes da prova da escola.",
              widget: "",
              notebookEntry: {
                title: "Mestria em Prompts",
                summary: "Comandos que especificam formato, público-alvo e limite de tamanho economizam tempo."
              }
            },
            challenge: {
              instruction: "Qual comando demonstra liderança de prompt para estudar com eficiência?",
              options: [
                { text: "'Explica tudo o que você sabe sobre história de qualquer jeito.'", correct: false },
                { text: "'Resuma os 5 pontos principais em tópicos objetivos, com linguagem simples para garotas de 14 anos, destacando datas e causas.'", correct: true }
              ],
              explanation: "VITÓRIA NO MINI-CHEFE! Você domina a arte de encomendar trabalhos para a IA!"
            }
          }
        ]
      },
      {
        id: "ia_cap3",
        title: "Capítulo 3: Ética, Deepfakes e Sociedade",
        levels: [
          {
            id: "ia11",
            num: 11,
            title: "O Perigo dos Deepfakes",
            concept: {
              title: "Quando os olhos podem ser enganados",
              text: "Deepfakes são vídeos ou áudios onde a IA troca o rosto ou clona a voz de alguém real para fazê-la falar coisas que nunca disse. Saber desconfiar é seu superpoder de defesa.",
              widget: "",
              notebookEntry: {
                title: "Deepfakes",
                summary: "Mídias sintéticas hiper-realistas criadas por IA. Sempre confirme a autenticidade antes de repassar."
              }
            },
            challenge: {
              instruction: "O que é um Deepfake gerado por IA?",
              options: [
                { text: "Um videogame de corrida de carros na lama.", correct: false },
                { text: "Uma montagem ultra-realista que manipula rostos e vozes para espalhar mentiras.", correct: true }
              ],
              explanation: "Atenção crítica é o melhor antivírus contra manipulação digital."
            }
          },
          {
            id: "ia12",
            num: 12,
            title: "Viés Algorítmico",
            concept: {
              title: "Por que precisamos de mais mulheres na tech?",
              text: "Se os algoritmos forem criados e treinados apenas por homens de um mesmo país, a IA vai carregar preconceitos sobre mulheres e minorias sem nem perceber.",
              widget: "",
              notebookEntry: {
                title: "Viés Algorítmico",
                summary: "Preconceitos históricos reproduzidos por máquinas quando as equipes criadoras não são diversas."
              }
            },
            challenge: {
              instruction: "Como combater o preconceito e o viés nas ferramentas inteligentes?",
              options: [
                { text: "Colocando mais garotas, mulheres e pessoas diversas liderando o treinamento dos modelos.", correct: true },
                { text: "Proibindo o uso de computadores em todo o planeta.", correct: false }
              ],
              explanation: "Essa é a missão do Amelias em Tech: ocupar as mesas onde o futuro é decidido!"
            }
          },
          {
            id: "ia13",
            num: 13,
            title: "Direitos Autorais e Arte",
            concept: {
              title: "Respeito a quem desenhou primeiro",
              text: "Muitos ilustradores protestam porque seus desenhos foram engolidos por bancos de dados gigantes sem pagamento nem permissão. A lei está correndo para proteger as criadoras humanas.",
              widget: "",
              notebookEntry: {
                title: "Direitos Autorais na IA",
                summary: "Modelos generativos dependem da criatividade humana preexistente e devem remunerar artistas."
              }
            },
            challenge: {
              instruction: "Por que artistas do mundo todo pedem regulamentação nas IAs de imagem?",
              options: [
                { text: "Porque os artistas odeiam qualquer tipo de novidade tecnológica.", correct: false },
                { text: "Para garantir que seus trabalhos autorais não sejam explorados sem autorização ou crédito.", correct: true }
              ],
              explanation: "Exato! Ética e reconhecimento de autoria andam sempre de mãos dadas."
            }
          },
          {
            id: "ia14",
            num: 14,
            title: "O Cofre de Segredos",
            concept: {
              title: "Privacidade em primeiro lugar!",
              text: "Tudo o que você digita em chats gratuitos de IA é gravado nos servidores da empresa para treinar as próximas versões. A IA não é sua amiga de segredos íntimos.",
              widget: "",
              notebookEntry: {
                title: "Privacidade com IA",
                summary: "Nunca compartilhe dados pessoais sensíveis (documentos, endereços, fotos íntimas) em chats de IA."
              }
            },
            challenge: {
              instruction: "O que NUNCA deve ser enviado como comando para ferramentas de IA?",
              options: [
                { text: "Dúvidas sobre lição de casa de biologia.", correct: false },
                { text: "Seus dados pessoais reais, fotos íntimas, senhas ou segredos familiares.", correct: true }
              ],
              explanation: "Isso aí! Você no controle da sua própria privacidade sempre."
            }
          },
          {
            id: "ia15",
            num: 15,
            title: "O Teste de Turing",
            concept: {
              title: "A prova de fogo de Alan Turing",
              text: "Em 1950, o cientista Alan Turing propôs: se um humano conversar por texto com uma máquina e não conseguir adivinhar que ela é um robô, a máquina passou no teste de inteligência.",
              widget: "",
              notebookEntry: {
                title: "Teste de Turing",
                summary: "Critério histórico criado para avaliar se um computador consegue exibir comportamento indistinguível de um humano."
              }
            },
            challenge: {
              instruction: "O famoso Teste de Turing foi criado para avaliar se:",
              options: [
                { text: "Uma máquina consegue demonstrar linguagem tão natural a ponto de parecer um humano.", correct: true },
                { text: "Um computador consegue mergulhar no fundo do oceano sem quebrar.", correct: false }
              ],
              explanation: "Perfeito! Turing foi um dos pioneiros da ciência da computação moderna."
            }
          }
        ]
      },
      {
        id: "ia_cap4",
        title: "Capítulo 4: O Futuro da Criação",
        levels: [
          {
            id: "ia16",
            num: 16,
            title: "IA Escrevendo Código",
            concept: {
              title: "A super estagiária de desenvolvimento",
              text: "Ferramentas como Lovable, Cursor e Bolt transformam frases comuns em código real (HTML, CSS, React). A desenvolvedora agora atua como uma maestrina regendo uma orquestra de código.",
              widget: "",
              notebookEntry: {
                title: "Desenvolvimento com IA",
                summary: "Engenharia de software moderna usa IA para acelerar tarefas mecânicas enquanto a humana foca em arquitetura."
              }
            },
            challenge: {
              instruction: "Como as programadoras modernas usam IA generativa em seu dia a dia?",
              options: [
                { text: "Para acelerar a criação de telas e protótipos a partir de comandos em linguagem natural.", correct: true },
                { text: "Deixando o computador ligado sozinho e indo dormir para sempre.", correct: false }
              ],
              explanation: "Sensacional! É exatamente o que você fez levando o design do Canva para o Lovable!"
            }
          },
          {
            id: "ia17",
            num: 17,
            title: "Agentes Autônomos",
            concept: {
              title: "Robôs trabalhando em equipe",
              text: "Um Agente de IA é capaz de quebrar um objetivo grande em tarefas menores sozinho: pesquisa, escreve, testa o código e avisa você quando tudo estiver pronto.",
              widget: "",
              notebookEntry: {
                title: "Agentes Autônomos",
                summary: "Sistemas inteligentes com capacidade de planejamento, execução em cadeia e autocorreção."
              }
            },
            challenge: {
              instruction: "O que faz um Agente Autônomo de Inteligência Artificial?",
              options: [
                { text: "É apenas um mouse sem fio que funciona com pilha.", correct: false },
                { text: "Planeja, executa tarefas em sequência e toma decisões sem precisar de um humano a cada clique.", correct: true }
              ],
              explanation: "Certíssimo! Agentes inteligentes são a fronteira mais quente da tecnologia atual."
            }
          },
          {
            id: "ia18",
            num: 18,
            title: "IA Salvando Vidas",
            concept: {
              title: "Tecnologia como escudo do planeta",
              text: "A IA está ajudando a prever queimadas na Amazônia por imagens de satélite, a diagnosticar doenças raras antes dos sintomas e a desenhar novas vacinas em questão de dias.",
              widget: "",
              notebookEntry: {
                title: "IA de Impacto Social",
                summary: "Aplicações de machine learning em ecologia, medicina diagnóstica e sustentabilidade global."
              }
            },
            challenge: {
              instruction: "Qual é um exemplo nobre do uso da Inteligência Artificial hoje?",
              options: [
                { text: "Enviar spam automático para todo mundo no WhatsApp.", correct: false },
                { text: "Analisar mutações biológicas para criar remédios mais eficazes e acessíveis.", correct: true }
              ],
              explanation: "Muito bem! A tecnologia é uma força multiplicadora de soluções para o mundo."
            }
          },
          {
            id: "ia19",
            num: 19,
            title: "A Alma Continua Humana",
            concept: {
              title: "O que nenhum computador jamais terá",
              text: "Máquinas calculam probabilidades, mas não sentem amor, não têm saudades, não sabem o gosto de um abraço e não conhecem a superação de uma garota brasileira lutando pelo seu futuro.",
              widget: "",
              notebookEntry: {
                title: "O Fator Humano",
                summary: "Empatia, intuição, ética e sensibilidade artística são exclusivos da humanidade."
              }
            },
            challenge: {
              instruction: "Por que as pessoas humanas continuarão sendo essenciais mesmo com IAs superpotentes?",
              options: [
                { text: "Porque apenas nós temos empatia, valores éticos, consciência e senso de justiça.", correct: true },
                { text: "Porque os robôs têm medo do escuro.", correct: false }
              ],
              explanation: "Nunca se esqueça disso: a técnica a gente aprende, o coração a gente cultiva!"
            }
          },
          {
            id: "ia20",
            num: 20,
            isBoss: true,
            title: "CHEFE SUPREMO: A Estrategista de IA",
            concept: {
              title: "A consagração da Líder Inteligente!",
              text: "Você cruzou todos os segredos da IA: prompt engineering, ética, visão computacional, deepfakes e programação assistida.",
              widget: "",
              notebookEntry: {
                title: "Mestrado em IA",
                summary: "Comando ético e técnico de ferramentas generativas para impacto social inclusivo."
              }
            },
            challenge: {
              instruction: "Sua escola quer criar um projeto social com IA para ajudar meninas de baixa renda a estudarem pelo celular. Qual proposta você apresenta?",
              options: [
                { text: "Comprar óculos de realidade virtual caríssimos que ninguém consegue usar.", correct: false },
                { text: "Criar uma assistente leve via WhatsApp que gera resumos objetivos sem gastar dados e protege a privacidade das garotas.", correct: true }
              ],
              explanation: "VITÓRIA HISTÓRICA! Você zerou o Mundo de Inteligência Artificial e conquistou a Insígnia: Estrategista de IA!"
            }
          }
        ]
      }
    ]
  },

  // ========================================================================
  // 3. JORNADA DE DADOS: DETETIVE DOS DADOS (20 FASES)
  // ========================================================================
  dados: {
    id: "dados",
    title: "Detetive dos Dados",
    subtitle: "Métricas, Redes Sociais e o Ouro Invisível",
    color: "#d1a826",
    icon: "fa-chart-pie",
    chapters: [
      {
        id: "dat_cap1",
        title: "Capítulo 1: O Que São Dados?",
        levels: [
          {
            id: "dat1",
            num: 1,
            title: "A Pegada Digital",
            concept: {
              title: "Cada toque vira um número",
              text: "Quando você abre um vídeo, clica no coração ou assiste a mesma dança três vezes, você não está só se divertindo: você está gerando <strong>dados</strong> que são gravados na nuvem.",
              widget: "",
              notebookEntry: {
                title: "Pegada Digital",
                summary: "Todo rastro de cliques, visualizações, buscas e conexões que deixamos ao navegar na web."
              }
            },
            challenge: {
              instruction: "O que compõe a sua 'Pegada Digital' nas redes sociais?",
              options: [
                { text: "Apenas a marca física do dedo no vidro da tela.", correct: false },
                { text: "O histórico de vídeos assistidos, curtidas, comentários e horários de conexão.", correct: true }
              ],
              explanation: "Perfeito! Cada ação vira um registro nos servidores das redes."
            }
          },
          {
            id: "dat2",
            num: 2,
            title: "Tipos de Dados",
            concept: {
              title: "Organizando os brinquedos da memória",
              text: "Os computadores separam as informações em tipos: <strong>Texto (String)</strong>, <strong>Número (Integer/Float)</strong> e <strong>Booleano</strong> (que só aceita Verdadeiro ou Falso).",
              widget: "",
              notebookEntry: {
                title: "Tipos Primitivos",
                summary: "Strings (letras), Números (cálculos) e Booleanos (Verdadeiro ou Falso)."
              }
            },
            challenge: {
              instruction: "Qual das opções abaixo representa um dado do tipo 'Booleano'?",
              options: [
                { text: "O nome completo da sua mentora", correct: false },
                { text: "Verdadeiro ou Falso (Sim / Não)", correct: true },
                { text: "O número de telefone da sua amiga", correct: false }
              ],
              explanation: "Booleano é a chave binária: ou a condição é Verdadeira (1) ou Falsa (0)."
            }
          },
          {
            id: "dat3",
            num: 3,
            title: "Onde os Dados Moram?",
            concept: {
              title: "A nuvem não é feita de algodão",
              text: "Guardar fotos na nuvem significa guardá-las em computadores reais gigantescos, chamados <strong>Data Centers</strong>, que ficam ligados 24 horas por dia em galpões super protegidos.",
              widget: "",
              notebookEntry: {
                title: "Data Centers",
                summary: "Infraestruturas físicas refrigeradas que hospedam os servidores onde a internet mundial vive."
              }
            },
            challenge: {
              instruction: "O que é a 'Nuvem' na tecnologia de verdade?",
              options: [
                { text: "Fumaça mágica que viaja pelo ar e entra no celular.", correct: false },
                { text: "Galpões com milhares de servidores protegidos conectados à internet pelo mundo todo.", correct: true }
              ],
              explanation: "Muito bem! O Google, a Amazon e a Microsoft gerenciam data centers continentais."
            }
          },
          {
            id: "dat4",
            num: 4,
            title: "Entrada vs Saída (Input / Output)",
            concept: {
              title: "O ciclo vital de todo programa",
              text: "<strong>Entrada (Input)</strong> é o dado que entra (o toque do dedo, o microfone). O computador processa e devolve a <strong>Saída (Output)</strong> (a tela acesa, o som no fone de ouvido).",
              widget: "",
              notebookEntry: {
                title: "Input & Output",
                summary: "O fluxo mestre de dados: Entrada do usuário ➡️ Processamento lógico ➡️ Saída visual/sonora."
              }
            },
            challenge: {
              instruction: "Quando você aperta o botão de volume do celular e a música fica mais alta, temos:",
              options: [
                { text: "Input (apertar a tecla) seguido de Output (o som tocar mais alto).", correct: true },
                { text: "Apenas saídas de dados sem nenhuma entrada.", correct: false }
              ],
              explanation: "Exato! Esse ciclo eterno de Entrada ➡️ Processamento ➡️ Saída comanda o planeta."
            }
          },
          {
            id: "dat5",
            num: 5,
            title: "Dados em Tempo Real",
            concept: {
              title: "A velocidade dos acontecimentos",
              text: "Aplicativos como o Waze ou a Uber sabem onde tem trânsito porque analisam a velocidade da localização de milhares de motoristas ao mesmo segundo.",
              widget: "",
              notebookEntry: {
                title: "Streaming de Dados",
                summary: "Processamento contínuo de fluxos de eventos em tempo real para cálculo dinâmico."
              }
            },
            challenge: {
              instruction: "Como o mapa do Waze sabe que uma rua ficou engarrafada agora há pouco?",
              options: [
                { text: "Eles têm fiscais olhando com binóculo em cima dos postes.", correct: false },
                { text: "Porque dezenas de celulares com o app aberto naquela rua reduziram a velocidade ao mesmo tempo.", correct: true }
              ],
              explanation: "Genial! O poder dos dados coletivos transforma a inteligência urbana."
            }
          }
        ]
      },
      {
        id: "dat_cap2",
        title: "Capítulo 2: Segredos das Redes Sociais",
        levels: [
          {
            id: "dat6",
            num: 6,
            title: "O Algoritmo do TikTok",
            concept: {
              title: "A métrica mais valiosa do mundo",
              text: "O TikTok não liga tanto para quem você segue. Ele mede o <strong>Tempo de Retenção</strong>: se você assistiu um vídeo de gatinho até o final, ele assume que você ama gatos e te manda mais vinte vídeos parecidos.",
              widget: "",
              notebookEntry: {
                title: "Taxa de Retenção",
                summary: "A métrica de ouro dos algoritmos de recomendação: o tempo exato que os olhos ficam presos na tela."
              }
            },
            challenge: {
              instruction: "Qual métrica tem o maior peso para o algoritmo recomendar novos vídeos para você?",
              options: [
                { text: "A porcentagem do vídeo que você assistiu antes de rolar a tela.", correct: true },
                { text: "A cor da capinha do seu celular.", correct: false }
              ],
              explanation: "Perfeito! Reter os olhos das pessoas no app é o objetivo de todo algoritmo social."
            }
          },
          {
            id: "dat7",
            num: 7,
            title: "A Bolha da Internet",
            concept: {
              title: "O espelho que só reflete você",
              text: "Como as redes sociais querem que você continue feliz clicando, elas começam a te mostrar apenas conteúdos com os quais você já concorda, criando uma <strong>Bolha Informacional</strong>.",
              widget: "",
              notebookEntry: {
                title: "Bolhas Sociais",
                summary: "Isolamento algorítmico que oculta pontos de vista discordantes para maximizar cliques confortáveis."
              }
            },
            challenge: {
              instruction: "O que é a 'Bolha de Filtros' criada pelos algoritmos?",
              options: [
                { text: "O isolamento em que você só recebe ideias parecidas com as suas, distorcendo a realidade.", correct: true },
                { text: "Uma proteção de plástico para o celular não estragar na água.", correct: false }
              ],
              explanation: "Show! Saber furar a bolha é a maior defesa contra a desinformação."
            }
          },
          {
            id: "dat8",
            num: 8,
            title: "O Rastro dos Cookies",
            concept: {
              title: "Migalhas que contam tudo",
              text: "Cookies da internet não são biscoitos de comer. São pequenos arquivos de texto que os sites gravam no seu navegador para lembrar quem você é e quais produtos você andou olhando.",
              widget: "",
              notebookEntry: {
                title: "Cookies Web",
                summary: "Arquivos de identificação persistente que mantêm sessões abertas e rastreiam interesses comerciais."
              }
            },
            challenge: {
              instruction: "Por que anúncios de um produto pesquisado continuam aparecendo em outros sites?",
              options: [
                { text: "Porque a loja contratou detetives para vigiar você pela janela.", correct: false },
                { text: "Porque redes de anúncio cruzam os dados dos cookies salvos no seu navegador.", correct: true }
              ],
              explanation: "Muito bem! O rastreamento entre sites alimenta o ecossistema de propaganda digital."
            }
          },
          {
            id: "dat9",
            num: 9,
            title: "O Preço do 'Gratuito'",
            concept: {
              title: "A moeda invisível",
              text: "Existe uma frase clássica no Vale do Silício: 'Se você não está pagando pelo produto, <strong>o produto é você</strong>'. Seus dados, sua atenção e seus cliques são o que geram lucro para as grandes plataformas.",
              widget: "",
              notebookEntry: {
                title: "Monetização de Atenção",
                summary: "Plataformas gratuitas trocam acesso por inventário publicitário direcionado por dados de perfil."
              }
            },
            challenge: {
              instruction: "Como empresas bilionárias de redes sociais faturam alto se o aplicativo é de graça?",
              options: [
                { text: "Vendendo espaços de anúncio ultra-segmentados baseados nos dados de interesse dos usuários.", correct: true },
                { text: "Pedindo moedas na calçada aos domingos.", correct: false }
              ],
              explanation: "Na mosca! Os dados são o verdadeiro petróleo da nova economia."
            }
          },
          {
            id: "dat10",
            num: 10,
            isBoss: true,
            title: "Mini-Chefe: Resgate da Base de Dados",
            concept: {
              title: "Uma boa análise começa com dados organizados!",
              text: "Uma planilha pode ter informações repetidas ou campos vazios. Antes de criar gráficos e tirar conclusões, uma cientista de dados precisa investigar e preparar essa base.",
              widget: "",
              notebookEntry: {
                title: "Limpeza de Dados",
                summary: "Identificar registros duplicados e informações incompletas ajuda a evitar análises incorretas."
              }
            },
            challenge: {
              instruction: "Investigue a tabela fictícia da pesquisa. Marque os registros duplicados ou incompletos para retirar da base e deixar apenas os dados prontos para análise:",
              options: [],
              explanation: "VITÓRIA NO MINI-CHEFE! Você identificou problemas na base antes de começar a análise."
            }
          }
        ]
      },
      {
        id: "dat_cap3",
        title: "Capítulo 3: Estatística na Vida Real",
        levels: [
          {
            id: "dat11",
            num: 11,
            title: "Gráficos Que Mentem",
            concept: {
              title: "Nem todo desenho bonito fala a verdade",
              text: "Algumas propagandas cortam a parte de baixo dos gráficos para fazer um crescimento de apenas 1% parecer um foguete subindo aos céus. Sempre olhe os números dos eixos!",
              widget: "",
              notebookEntry: {
                title: "Distorções Gráficas",
                summary: "Manipulações visuais em eixos numéricos que inflam ou minimizam tendências propositalmente."
              }
            },
            challenge: {
              instruction: "Como um gráfico enganoso distorce a percepção das pessoas?",
              options: [
                { text: "Alterando a escala dos eixos para aumentar ou diminuir visualmente as diferenças reais.", correct: true },
                { text: "Usando tintas magnéticas especiais no vidro.", correct: false }
              ],
              explanation: "Show! Análise crítica de dados é uma competência de liderança fundamental."
            }
          },
          {
            id: "dat12",
            num: 12,
            title: "Mulheres na TI em Números",
            concept: {
              title: "Os dados da nossa missão",
              text: "Segundo a pesquisa da Pretalab e os dados do IBGE, as mulheres ocupam <strong>menos de 20%</strong> das vagas em tecnologia no Brasil. E apenas 15% das formadas em computação são garotas.",
              widget: "",
              notebookEntry: {
                title: "Gênero e Tecnologia no Brasil",
                summary: "Estatísticas que comprovam a sub-representação feminina em STEM e sustentam a missão do Amelias."
              }
            },
            challenge: {
              instruction: "Por que esses dados sobre a presença feminina são tão importantes?",
              options: [
                { text: "Para fazer as garotas desistirem da tecnologia.", correct: false },
                { text: "Porque comprovam onde existe desigualdade e orientam projetos sociais para abrir caminhos.", correct: true }
              ],
              explanation: "Exatamente! Medir a realidade é o primeiro passo para transformá-la."
            }
          },
          {
            id: "dat13",
            num: 13,
            title: "Média versus Mediana",
            concept: {
              title: "Quando um número extremo engana todo mundo",
              text: "Se 4 amigas ganham R$ 1.000 e um chefe ganha R$ 100.000, o salário 'médio' do grupo parece ser de mais de R$ 20.000, o que é uma ilusão! A <strong>mediana</strong> mostra o número do meio real.",
              widget: "",
              notebookEntry: {
                title: "Média vs Mediana",
                summary: "A mediana separa a metade superior da inferior e é resistente a valores discrepantes (outliers)."
              }
            },
            challenge: {
              instruction: "Em análises de salários com grandes desigualdades, por que a mediana costuma ser mais confiável do que a média simples?",
              options: [
                { text: "Porque ela não se deixa puxar por valores extremos e reflete melhor a maioria.", correct: true },
                { text: "Porque a mediana é sempre o número mais bonito.", correct: false }
              ],
              explanation: "Perfeito! Toda cientista de dados experiente sabe que médias puras escondem abismos."
            }
          },
          {
            id: "dat14",
            num: 14,
            title: "Amostragem Justa",
            concept: {
              title: "O tamanho do espelho",
              text: "Se você quiser saber qual é a cantora favorita de uma escola de 1.000 alunas, não adianta perguntar só para o seu grupo de 3 amigas íntimas. Você precisa de uma amostra diversa e representativa.",
              widget: "",
              notebookEntry: {
                title: "Amostragem Estatística",
                summary: "Coleta representativa e aleatória que reflete com fidelidade as características de uma população."
              }
            },
            challenge: {
              instruction: "Qual método representa uma amostragem de dados confiável para uma pesquisa escolar?",
              options: [
                { text: "Sortear aleatoriamente alunas de diferentes turmas, turnos e idades.", correct: true },
                { text: "Perguntar apenas para quem está sentada na mesma mesa que você.", correct: false }
              ],
              explanation: "Muito bem! Amostragens aleatórias e plurais eliminam vícios na pesquisa."
            }
          },
          {
            id: "dat15",
            num: 15,
            title: "Correlação não é Causalidade",
            concept: {
              title: "A pegadinha clássica da ciência",
              text: "No verão, o consumo de sorvete bate recordes e o número de queimaduras solares também. Isso quer dizer que comer sorvete queima a pele? Claro que não! O sol quente causou as duas coisas.",
              widget: "",
              notebookEntry: {
                title: "Correlação vs Causalidade",
                summary: "Duas variáveis variarem juntas não implica que uma é causa da outra. Sempre busque o fator oculto."
              }
            },
            challenge: {
              instruction: "Qual conclusão representa o erro de confundir correlação com causalidade?",
              options: [
                { text: "Dizer que quem não bebe água fica desidratada.", correct: false },
                { text: "Dizer que acordar cedo causa gripe só porque as duas coisas aconteceram no mesmo mês.", correct: true }
              ],
              explanation: "Brilhante! Essa clareza de pensamento evita conclusões falsas no trabalho de dados."
            }
          }
        ]
      },
      {
        id: "dat_cap4",
        title: "Capítulo 4: Big Data e Tomada de Decisão",
        levels: [
          {
            id: "dat16",
            num: 16,
            title: "A Retrospectiva do Spotify",
            concept: {
              title: "Seus dados virando festival",
              text: "O Spotify Wrapped calcula quantos minutos você ouviu, seus artistas mais tocados e seu gênero musical favorito cruzando bilhões de cliques de milhões de usuários simultaneamente.",
              widget: "",
              notebookEntry: {
                title: "Big Data na Prática",
                summary: "Processamento de petabytes de dados brutos transformados em narrativas personalizadas."
              }
            },
            challenge: {
              instruction: "O que permite que o Spotify monte gráficos de retrospectiva personalizados para todo o planeta?",
              options: [
                { text: "Sistemas distribuídos de Big Data que armazenam e processam cada clique do seu ano.", correct: true },
                { text: "Funcionários ouvindo o que você escuta com um fone de ouvido na central.", correct: false }
              ],
              explanation: "Show! O uso inteligente de dados transforma métricas em entretenimento."
            }
          },
          {
            id: "dat17",
            num: 17,
            title: "A Lei LGPD",
            concept: {
              title: "O Brasil protegendo você",
              text: "A Lei Geral de Proteção de Dados (LGPD) diz que nenhuma empresa pode coletar seus dados sem explicar claramente para quê eles servem e sem pedir o consentimento formal de quem usa.",
              widget: "",
              notebookEntry: {
                title: "LGPD",
                summary: "Marco legal brasileiro que assegura o direito à transparência, consentimento e exclusão de dados pessoais."
              }
            },
            challenge: {
              instruction: "Pela lei LGPD no Brasil, o que você tem o direito de exigir de qualquer aplicativo?",
              options: [
                { text: "Ganhar um lanche de graça toda sexta-feira.", correct: false },
                { text: "Excluir permanentemente seus dados pessoais e histórico dos servidores da empresa.", correct: true }
              ],
              explanation: "Perfeito! O direito ao esquecimento e à exclusão de dados é garantia legal."
            }
          },
          {
            id: "dat18",
            num: 18,
            title: "Bancos de Dados e Tabelas",
            concept: {
              title: "Planilhas turbinadas por código",
              text: "Bancos de dados relacionais (SQL) organizam informações em tabelas interligadas. Uma tabela guarda as 'Alunas' e outra tabela guarda as 'Notas', conectadas por um código de matrícula único.",
              widget: "",
              notebookEntry: {
                title: "Bancos Relacionais (SQL)",
                summary: "Tabelas organizadas com chaves de relacionamento que evitam redundância e garantem integridade."
              }
            },
            challenge: {
              instruction: "O que une informações de duas tabelas diferentes em um banco de dados relacional?",
              options: [
                { text: "Uma linha de costura de barbante.", correct: false },
                { text: "Uma Chave Primária compartilhada (como um ID ou número de matrícula único).", correct: true }
              ],
              explanation: "Mandou muito bem! Esse é o princípio fundamental de qualquer banco de dados profissional."
            }
          },
          {
            id: "dat19",
            num: 19,
            title: "Visualização de Dados (DataViz)",
            concept: {
              title: "A beleza que convence diretorias",
              text: "Uma planilha cheia de 10.000 linhas numéricas dá sono em qualquer um. Mas um gráfico de linhas elegante com cores da paleta Amelias faz qualquer pessoa entender o problema em segundos.",
              widget: "",
              notebookEntry: {
                title: "Data Visualization",
                summary: "Arte e técnica de comunicar insights estatísticos através de diagramas e gráficos claros."
              }
            },
            challenge: {
              instruction: "Qual é o principal objetivo da Visualização de Dados (DataViz)?",
              options: [
                { text: "Tornar padrões, tendências e dados complexos fáceis de compreender visualmente.", correct: true },
                { text: "Esconder os números reais para ninguém notar os erros.", correct: false }
              ],
              explanation: "Isso aí! Transformar números em histórias visuais claras é poder puro."
            }
          },
          {
            id: "dat20",
            num: 20,
            isBoss: true,
            title: "CHEFE SUPREMO: A História por Trás dos Dados",
            concept: {
              title: "Transforme uma tabela em uma descoberta!",
              text: "Você já investigou dados, percebeu distorções e aprendeu a criar gráficos. Agora vai assumir a missão de escolher informações, construir uma visualização e explicar o que ela revela.",
              widget: "",
              notebookEntry: {
                title: "Narrativa com Dados",
                summary: "Escolher uma visualização adequada e comunicar uma conclusão clara são etapas essenciais para transformar dados em informação."
              }
            },
            challenge: {
              instruction: "Assuma o painel de uma cientista de dados: escolha um conjunto de dados fictício, monte uma visualização e escreva a descoberta que você apresentaria ao público.",
              options: [],
              explanation: "VITÓRIA HISTÓRICA! Você transformou dados em uma história visual e conquistou a Insígnia Lendária: Cientista de Dados!"
            }
          }
        ]
      }
    ]
  },

  // ========================================================================
  // 4. JORNADA DE SEGURANÇA: ESCUDO DIGITAL (20 FASES)
  // ========================================================================
  seguranca: {
    id: "seguranca",
    title: "Escudo Digital",
    subtitle: "Cibersegurança, Privacidade e Hackers do Bem",
    color: "#b01a40",
    icon: "fa-shield-halved",
    chapters: [
      {
        id: "seg_cap1",
        title: "Capítulo 1: Fortalezas e Chaves",
        levels: [
          {
            id: "seg1",
            num: 1,
            title: "A Ilusão da Senha Fácil",
            concept: {
              title: "A porta aberta para os curiosos",
              text: "Colocar '123456', o nome do seu pet ou o dia do seu aniversário como senha é a mesma coisa que trancar a porta de casa e deixar a chave pendurada do lado de fora da maçaneta.",
              widget: "password_sim",
              notebookEntry: {
                title: "Senhas Vulneráveis",
                summary: "Datas de nascimento, nomes próprios e sequências são as primeiras tentativas testadas por robôs invasores."
              }
            },
            challenge: {
              instruction: "Por que usar sua data de nascimento como senha é perigoso?",
              options: [
                { text: "Porque qualquer pessoa pode descobrir essa data facilmente olhando seu perfil no Instagram.", correct: true },
                { text: "Porque os teclados de celular quebram ao digitar números.", correct: false }
              ],
              explanation: "Exato! Dados conhecidos são as primeiras tentativas de qualquer ataque."
            }
          },
          {
            id: "seg2",
            num: 2,
            title: "Senhas Inquebráveis",
            concept: {
              title: "A fórmula da muralha digital",
              text: "Senhas fortes misturam <strong>letras maiúsculas, minúsculas, números e caracteres especiais</strong> (como !, @, #). Melhor ainda é usar uma frase inteira comprida!",
              widget: "password_sim",
              notebookEntry: {
                title: "Entropia de Senha",
                summary: "Combinar caracteres variados com mais de 12 dígitos eleva o tempo de quebra para milhares de anos."
              }
            },
            challenge: {
              instruction: "Qual destas senhas levaria mais de 4.000 anos para ser quebrada por um computador de força bruta?",
              options: [
                { text: "amelia2026", correct: false },
                { text: "Girassol#2026!TechSegura", correct: true },
                { text: "senha1234", correct: false }
              ],
              explanation: "Perfeito! A mistura de símbolos e mais de 16 caracteres cria uma barreira impenetrável."
            }
          },
          {
            id: "seg3",
            num: 3,
            title: "Ataques de Força Bruta",
            concept: {
              title: "O robô martelando a porta",
              text: "Um ataque de força bruta não é alguém adivinhando: é um programa que testa 100 bilhões de combinações de caracteres por segundo até encontrar a chave certa.",
              widget: "",
              notebookEntry: {
                title: "Força Bruta (Brute Force)",
                summary: "Método automatizado de tentativa e erro exaustivo interrompido por travas de tentativas repetidas."
              }
            },
            challenge: {
              instruction: "Como os aplicativos se defendem contra robôs de força bruta?",
              options: [
                { text: "Bloqueando temporariamente a conta após 3 ou 5 tentativas erradas seguidas.", correct: true },
                { text: "Desligando a energia elétrica da rua do invasor.", correct: false }
              ],
              explanation: "Muito bem! O bloqueio por tentativas interrompe o bombardeio de senhas do robô."
            }
          },
          {
            id: "seg4",
            num: 4,
            title: "Autenticação em 2 Fatores (2FA)",
            concept: {
              title: "A fechadura dupla que salva contas",
              text: "Mesmo que alguém descubra sua senha, se você tiver o 2FA ligado, o invasor não consegue entrar porque precisará também do código de 6 dígitos que chega no seu aparelho físico.",
              widget: "",
              notebookEntry: {
                title: "2FA (Autenticação Dupla)",
                summary: "Camada essencial de defesa: exige a senha somada a um token temporário exclusivo do seu dispositivo."
              }
            },
            challenge: {
              instruction: "O que acontece se um estranho roubar sua senha mas você tiver o 2FA ativado?",
              options: [
                { text: "Ele consegue entrar normalmente e muda sua foto.", correct: false },
                { text: "Ele não consegue entrar, porque não possui o segundo código temporário do seu celular.", correct: true }
              ],
              explanation: "Show! O 2FA é a maior barreira de proteção do usuário comum."
            }
          },
          {
            id: "seg5",
            num: 5,
            title: "Uma Senha Para Cada Lugar",
            concept: {
              title: "O perigo da chave mestra única",
              text: "Se você usa a mesmíssima senha no joguinho, no e-mail, na rede social e no banco, se aquele joguinho sofrer um vazamento, todas as suas outras contas caem juntas no mesmo dia.",
              widget: "",
              notebookEntry: {
                title: "Segregação de Credenciais",
                summary: "Nunca reutilizar senhas críticas em múltiplos serviços digitais."
              }
            },
            challenge: {
              instruction: "Por que você deve evitar usar a mesma senha em todos os seus aplicativos?",
              options: [
                { text: "Para evitar que o vazamento em um site exponha o acesso a todas as suas outras contas.", correct: true },
                { text: "Porque o celular se recusa a salvar a mesma palavra duas vezes.", correct: false }
              ],
              explanation: "Exatamente! Isole os riscos: se uma fortaleza cair, as outras continuam trancadas."
            }
          }
        ]
      },
      {
        id: "seg_cap2",
        title: "Capítulo 2: Caça aos Golpes Virtuais",
        levels: [
          {
            id: "seg6",
            num: 6,
            title: "O Que é Phishing?",
            concept: {
              title: "A pescaria de dados na rede",
              text: "Phishing vem de 'pescar'. O golpista joga uma isca (um e-mail falso de banco, uma mensagem de sorteio) para fazer você morder o anzol e digitar seus dados em uma página falsa.",
              widget: "",
              notebookEntry: {
                title: "Phishing",
                summary: "Engenharia social que utiliza links falsos e mensagens alarmantes para roubar senhas e credenciais."
              }
            },
            challenge: {
              instruction: "Como funciona uma armadilha clássica de Phishing?",
              options: [
                { text: "Um vírus que come a memória física do celular.", correct: false },
                { text: "Um link falso que imita um site oficial para capturar senhas digitadas pela vítima.", correct: true }
              ],
              explanation: "Perfeito! Olhar a URL com atenção é a maior defesa contra páginas falsas."
            }
          },
          {
            id: "seg7",
            num: 7,
            title: "O Golpe do WhatsApp",
            concept: {
              title: "Usando a emoção para roubar",
              text: "Alguém cria um perfil com a foto de uma amiga sua e manda mensagem de um número novo: 'Perdi meu celular, estou desesperada, me manda um Pix de R$ 50 para pagar o táxi!'.",
              widget: "",
              notebookEntry: {
                title: "Golpe do Número Novo",
                summary: "Urgência fabricada em mensagens de WhatsApp. Nunca transfira valores sem ouvir a voz conhecida da pessoa."
              }
            },
            challenge: {
              instruction: "O que você deve fazer ao receber um pedido de Pix urgente de um número novo dizendo ser sua mãe ou amiga?",
              options: [
                { text: "Ligar para o número antigo conhecido dela ou falar pessoalmente antes de transferir qualquer valor.", correct: true },
                { text: "Mandar o dinheiro imediatamente sem fazer perguntas.", correct: false }
              ],
              explanation: "Mandou bem! O senso de urgência é a ferramenta predileta dos golpistas."
            }
          },
          {
            id: "seg8",
            num: 8,
            title: "Robux e Moedas Grátis?",
            concept: {
              title: "Quando o queijo é de graça, a ratoeira é grande",
              text: "Vídeos no TikTok prometendo 10.000 Robux, V-Bucks ou Diamantes em sites terceiros são 100% golpes para roubar sua conta ou instalar programas espiões no seu celular.",
              widget: "",
              notebookEntry: {
                title: "Golpes em Jogos Online",
                summary: "Promessas de moedas gratuitas fora dos canais oficiais dos jogos são sempre armadilhas de roubo."
              }
            },
            challenge: {
              instruction: "Um site promete milhares de moedas de jogo grátis se você colocar seu login e senha. Isso é:",
              options: [
                { text: "Uma promoção secreta oficial super bondosa.", correct: false },
                { text: "Uma armadilha para roubar sua conta e seus itens conquistados no jogo.", correct: true }
              ],
              explanation: "Exatamente! Nunca coloque seus dados fora do aplicativo oficial do jogo."
            }
          },
          {
            id: "seg9",
            num: 9,
            title: "Perigos do Wi-Fi Público",
            concept: {
              title: "A rede aberta sem tranca",
              text: "Em redes de Wi-Fi abertas de praças ou restaurantes sem senha, qualquer pessoa conectada com softwares de monitoramento consegue espiar o tráfego não-criptografado de quem está por perto.",
              widget: "",
              notebookEntry: {
                title: "Wi-Fi Público",
                summary: "Redes abertas podem ser monitoradas por terceiros. Evite transações bancárias ou login em conexões desprotegidas."
              }
            },
            challenge: {
              instruction: "Qual cuidado você deve ter ao usar o Wi-Fi público e gratuito de uma rodoviária?",
              options: [
                { text: "Nunca ligar o brilho da tela do aparelho.", correct: false },
                { text: "Não acessar contas bancárias nem fazer compras online com cartão naquela conexão.", correct: true }
              ],
              explanation: "Show! Deixe tarefas financeiras e dados sensíveis para o seu 4G seguro ou Wi-Fi de casa."
            }
          },
          {
            id: "seg10",
            num: 10,
            isBoss: true,
            title: "Mini-Chefe: A Detetive de Links",
            concept: {
              title: "O olho clínico da cibersegurança!",
              text: "Você recebeu dois links para votar na sua amiga em um concurso escolar. Um deles é falso e quer roubar sua conta.",
              widget: "",
              notebookEntry: {
                title: "Análise de Domínios",
                summary: "Subdomínios suspeitos, extensões estranhas e erros sutis de grafia entregam links maliciosos."
              }
            },
            challenge: {
              instruction: "Qual dos dois links abaixo é o oficial e SEGURO do Instagram?",
              options: [
                { text: "https://www.instagram.com/ameliasemtech", correct: true },
                { text: "http://www.instagram-seguranca-verificacao-aluna.net/login", correct: false }
              ],
              explanation: "VITÓRIA NO MINI-CHEFE! Nomes longos com domínios esquisitos (.net, traços extras) denunciam o golpe na hora!"
            }
          }
        ]
      },
      {
        id: "seg_cap3",
        title: "Capítulo 3: Sua Privacidade no Ar",
        levels: [
          {
            id: "seg11",
            num: 11,
            title: "Metadados de Fotografias",
            concept: {
              title: "O segredo escondido no arquivo da foto",
              text: "Quando você tira uma foto com o GPS ativado, o arquivo guarda silenciosamente o modelo do seu celular, o horário e as coordenadas exatas da sua rua em um pacote chamado EXIF.",
              widget: "",
              notebookEntry: {
                title: "Metadados EXIF",
                summary: "Informações ocultas em fotos digitais que revelam data, câmera e coordenadas geográficas exatas."
              }
            },
            challenge: {
              instruction: "O que os metadados (EXIF) de uma fotografia podem revelar na internet?",
              options: [
                { text: "As coordenadas de latitude e longitude exatas de onde a foto foi tirada.", correct: true },
                { text: "O preço da blusa que a pessoa estava vestindo.", correct: false }
              ],
              explanation: "Certíssimo! Desativar o geolocalizador das fotos mantém sua intimidade protegida."
            }
          },
          {
            id: "seg12",
            num: 12,
            title: "Stories Sem Riscos",
            concept: {
              title: "Cuidado com o fundo da imagem",
              text: "Postar fotos em tempo real com o logotipo da sua escola no uniforme, a placa da esquina ou a fachada da sua casa permite que pessoas desconhecidas mapeiem sua rotina diária.",
              widget: "",
              notebookEntry: {
                title: "Segurança em Redes Abertas",
                summary: "Evitar expor fachadas, uniformes escolares e trajetos em tempo real em redes sociais públicas."
              }
            },
            challenge: {
              instruction: "Qual cuidado de segurança física é recomendado ao postar fotos em redes sociais abertas?",
              options: [
                { text: "Tirar fotos apenas com o celular de ponta-cabeça.", correct: false },
                { text: "Ocultar o nome da sua escola no uniforme e não postar a localização em tempo real.", correct: true }
              ],
              explanation: "Muito bem! Segurança cibernética reflete diretamente na sua segurança no mundo real."
            }
          },
          {
            id: "seg13",
            num: 13,
            title: "Engenharia Social",
            concept: {
              title: "O hacker que não precisa de código",
              text: "Engenharia social é a manipulação psicológica: o invasor pesquisa seus gostos, se aproxima fingindo ser amiga de infância e pede um código do seu celular com a maior simpatia.",
              widget: "",
              notebookEntry: {
                title: "Engenharia Social",
                summary: "Táticas de convencimento psicológico para induzir a vítima a fornecer chaves voluntariamente."
              }
            },
            challenge: {
              instruction: "O que é um ataque de 'Engenharia Social'?",
              options: [
                { text: "Enganar e manipular pessoas psicologicamente para que elas próprias entreguem seus dados.", correct: true },
                { text: "Construir pontes e estradas no computador.", correct: false }
              ],
              explanation: "Na mosca! Por isso desconfiança saudável e prudência são virtudes de segurança."
            }
          },
          {
            id: "seg14",
            num: 14,
            title: "Permissões de Aplicativos",
            concept: {
              title: "Por que a lanterna quer seus contatos?",
              text: "Muitos aplicativos gratuitos ganham dinheiro vendendo dados. Se um joguinho de quebra-cabeça pede acesso ao microfone e à lista de chamadas, tem algo muito errado aí.",
              widget: "",
              notebookEntry: {
                title: "Gestão de Permissões",
                summary: "Conceder aos aplicativos apenas o acesso estritamente indispensável para seu funcionamento."
              }
            },
            challenge: {
              instruction: "O que você deve fazer ao notar que um app simples de calculadora pediu acesso aos seus contatos e microfone?",
              options: [
                { text: "Aceitar tudo sem ler para a conta abrir mais rápido.", correct: false },
                { text: "Negar as permissões abusivas ou desinstalar o aplicativo imediatamente.", correct: true }
              ],
              explanation: "Show! Ficar de olho nas permissões do celular corta espionagens silenciosas."
            }
          },
          {
            id: "seg15",
            num: 15,
            title: "A Navegação Anônima",
            concept: {
              title: "A capa da invisibilidade que tem furos",
              text: "A aba anônima só não salva o histórico no SEU aparelho. O provedor de internet, o dono do Wi-Fi e os sites que você visita continuam sabendo exatamente o que você acessou.",
              widget: "",
              notebookEntry: {
                title: "Navegação Privada",
                summary: "Não armazena cache nem histórico no dispositivo local, mas não garante anonimato na rede externa."
              }
            },
            challenge: {
              instruction: "O que a navegação em guia anônima faz de verdade?",
              options: [
                { text: "Torna a usuária 100% invisível para a polícia e para os sites.", correct: false },
                { text: "Não salva o histórico e os cookies no próprio aparelho após o fechamento da janela.", correct: true }
              ],
              explanation: "Exatamente! Desmistificar a aba anônima protege contra ilusões de privacidade."
            }
          }
        ]
      },
      {
        id: "seg_cap4",
        title: "Capítulo 4: Hackers do Bem e Criptografia",
        levels: [
          {
            id: "seg16",
            num: 16,
            title: "Chapéu Branco vs Chapéu Preto",
            concept: {
              title: "Os dois lados da força digital",
              text: "Hackers de chapéu preto (Black Hats) invadem para roubar e extorquir. Hackers de chapéu branco (White Hats) usam a mesma genialidade para encontrar as falhas e consertá-las antes dos bandidos.",
              widget: "",
              notebookEntry: {
                title: "Hacking Ético",
                summary: "Profissionais de segurança que testam sistemas com autorização para blindar infraestruturas contra criminosos."
              }
            },
            challenge: {
              instruction: "Qual é o objetivo de uma Hacker Ética (White Hat)?",
              options: [
                { text: "Invadir contas de redes sociais de colegas de escola para brincar.", correct: false },
                { text: "Encontrar vulnerabilidades em sistemas autorizados para protegê-los contra ataques.", correct: true }
              ],
              explanation: "Excelente! É uma das profissões mais bem remuneradas e respeitadas do mercado."
            }
          },
          {
            id: "seg17",
            num: 17,
            title: "Criptografia de Ponta a Ponta",
            concept: {
              title: "O cadeado matemático inviolável",
              text: "A criptografia transforma seu 'Oi, amiga!' em um código indecifrável (ex: `9f@#x1!z`). Só o celular da sua amiga tem a chave matemática para traduzir de volta.",
              widget: "",
              notebookEntry: {
                title: "Criptografia Ponta a Ponta",
                summary: "Cifragem matemática que impede provedores, governos e invasores de interceptarem mensagens em trânsito."
              }
            },
            challenge: {
              instruction: "Como a criptografia de ponta a ponta protege conversas no WhatsApp?",
              options: [
                { text: "Apagando todas as mensagens da internet a cada 10 segundos.", correct: false },
                { text: "Embaralhando a mensagem no envio e só permitindo a leitura no celular de quem recebe.", correct: true }
              ],
              explanation: "Perfeito! A matemática pura garante o sigilo inviolável das conversas."
            }
          },
          {
            id: "seg18",
            num: 18,
            title: "Vazamentos de Dados",
            concept: {
              title: "Quando o castelo das empresas falha",
              text: "Às vezes, grandes servidores são atacados e listas com milhões de e-mails vazam. Sites gratuitos como 'Have I Been Pwned' mostram se o seu e-mail já apareceu em alguma lista vazada.",
              widget: "",
              notebookEntry: {
                title: "Vazamentos (Breaches)",
                summary: "Incidentes de exfiltração de dados que demandam a troca imediata de senhas nos serviços afetados."
              }
            },
            challenge: {
              instruction: "Se um site onde você tinha cadastro avisar que sofreu vazamento de dados, qual a atitude correta?",
              options: [
                { text: "Trocar imediatamente a senha daquele serviço e de qualquer outro onde usava a mesma senha.", correct: true },
                { text: "Não fazer nada e fingir que não leu o comunicado.", correct: false }
              ],
              explanation: "Muito bem! Agilidade para alterar senhas corta a ação de golpistas."
            }
          },
          {
            id: "seg19",
            num: 19,
            title: "Caçadoras de Recompensas (Bug Bounty)",
            concept: {
              title: "Sendo paga para achar falhas",
              text: "Empresas como Google, Meta e Apple pagam milhares de dólares para garotas e pesquisadoras que encontram falhas de segurança em seus aplicativos e relatam com responsabilidade.",
              widget: "",
              notebookEntry: {
                title: "Bug Bounty",
                summary: "Programas de remuneração financeira por vulnerabilidades reportadas de maneira responsável."
              }
            },
            challenge: {
              instruction: "O que são programas de 'Bug Bounty' em grandes empresas de tecnologia?",
              options: [
                { text: "Aulas para ensinar computadores a capturar besouros na natureza.", correct: false },
                { text: "Programas de premiação em dinheiro para quem encontra e reporta falhas de segurança com ética.", correct: true }
              ],
              explanation: "Brilhante! Muitas jovens conquistam sua independência financeira com Bug Bounty."
            }
          },
          {
            id: "seg20",
            num: 20,
            isBoss: true,
            title: "CHEFE SUPREMO: A Guardiã Digital",
            concept: {
              title: "A consagração do Escudo Inabalável!",
              text: "Você dominou senhas inquebráveis, 2FA, combate a phishing, metadados, criptografia, engenharia social e defesa de sistemas.",
              widget: "",
              notebookEntry: {
                title: "Mestrado em Cibersegurança",
                summary: "Domínio de proteção contra engenharia social, cifragem, 2FA e higiene de segurança cibernética."
              }
            },
            challenge: {
              instruction: "Sua prima recebeu um SMS dizendo que o cartão do banco dela foi cancelado e pedindo clique em um link suspeito. Como você a protege?",
              options: [
                { text: "Manda clicar correndo antes que o banco feche a conta dela.", correct: false },
                { text: "Explica que é phishing de urgência, não clica no link e liga no canal oficial do banco com ela.", correct: true }
              ],
              explanation: "VITÓRIA HISTÓRICA! Você zerou o Mundo de Segurança e conquistou a Insígnia Lendária: Guardiã Digital do Amelias Play!"
            }
          }
        ]
      }
    ]
  },

  // ========================================================================
  // 5. JORNADA DE PROGRAMAÇÃO: A LÍNGUA DAS MÁQUINAS (20 FASES)
  // ========================================================================
  programacao: {
    id: "programacao",
    title: "A Língua das Máquinas",
    subtitle: "Binários, Lógica, Algoritmos e Criação",
    color: "#4c4e80",
    icon: "fa-terminal",
    chapters: [
      {
        id: "prog_cap1",
        title: "Capítulo 1: O Pensamento do Computador",
        levels: [
          {
            id: "p1",
            num: 1,
            title: "O Que é Programar?",
            concept: {
              title: "Dando ordens à máquina mais obediente do mundo",
              text: "Programar não é decorar códigos misteriosos: é <strong>ensinar o computador a resolver um problema passo a passo</strong>. Você pensa a estratégia e a máquina executa com velocidade inacreditável.",
              widget: "binary_bulbs",
              notebookEntry: {
                title: "Pensamento Computacional",
                summary: "Capacidade de decompor problemas complexos em etapas atômicas e lógicas compreensíveis por máquinas."
              }
            },
            challenge: {
              instruction: "Qual é a essência da programação de computadores?",
              options: [
                { text: "Escrever instruções lógicas e claras para uma máquina executar um objetivo.", correct: true },
                { text: "Ficar digitando números aleatórios no escuro feito filme de espionagem.", correct: false }
              ],
              explanation: "Perfeito! A lógica e o raciocínio vêm antes de qualquer linha digitada."
            }
          },
          {
            id: "p2",
            num: 2,
            title: "Código Binário: 0 e 1",
            concept: {
              title: "Tudo é luz que acende e apaga",
              text: "No coração de qualquer processador existem bilhões de chavinhas chamadas transistores. Quando a eletricidade passa, temos o <strong>1 (Ligado)</strong>. Quando não passa, temos o <strong>0 (Desligado)</strong>.",
              widget: "",
              notebookEntry: {
                title: "Código Binário",
                summary: "Sistema de base 2 que representa dados digitais por meio de circuitos elétricos ligados (1) ou desligados (0)."
              }
            },
            challenge: {
              instruction: "Por que os computadores utilizam o sistema binário (0 e 1) no nível mais básico?",
              options: [
                { text: "Porque seus circuitos elétricos operam com dois estados físicos: ligado (1) ou desligado (0).", correct: true },
                { text: "Porque os cientistas antigos tinham preguiça de inventar os outros números.", correct: false }
              ],
              explanation: "Show! O sistema de base 2 é a espinha dorsal de toda a engenharia da computação."
            }
          },
          {
            id: "p3",
            num: 3,
            title: "A Matemática dos Bits",
            concept: {
              title: "Somando potências de dois sem sofrer",
              text: "Cada bit numa sequência dobra de valor da direita para a esquerda: <strong>... 16, 8, 4, 2, 1</strong>. Para formar qualquer número, basta somar os valores das chaves que estão no 1!",
              widget: "binary_bulbs",
              notebookEntry: {
                title: "Base 2 e Bits",
                summary: "Cada posição de bit representa uma potência de dois (8, 4, 2, 1). Bits ligados são somados para formar números."
              }
            },
            challenge: {
              instruction: "Com 3 bits (valores 4, 2 e 1), como escrevemos o número 6 em binário?",
              options: [
                { text: "001 (que vale apenas 1).", correct: false },
                { text: "110 (pois ligamos o 4 e o 2: 4 + 2 + 0 = 6).", correct: true },
                { text: "111 (que somaria 7).", correct: false }
              ],
              explanation: "Genial! Você somou as potências de 2 perfeitamente!"
            }
          },
          {
            id: "p4",
            num: 4,
            title: "A Tabela ASCII",
            concept: {
              title: "O tradutor que transforma número em letra",
              text: "Antes de representar uma letra, vamos entender o <strong>byte</strong>: um grupo de 8 bits. Cada bit pode estar desligado (0) ou ligado (1). Juntos, os 8 bits formam um código. Na tabela ASCII, a letra <strong>A</strong> maiúscula corresponde ao número decimal <strong>65</strong>. Em 8 bits, 65 é <strong>01000001</strong>: acendemos as posições 64 e 1, e deixamos as outras apagadas.",
              widget: 'binary_bulbs',
              widgetConfig: {
                bits: [128, 64, 32, 16, 8, 4, 2, 1],
                target: 65,
                title: 'UM BYTE: 8 LÂMPADAS',
                description: 'Cada lâmpada representa 1 bit. Apagada = 0; acesa = 1. Para formar 65, acenda as posições que somam 64 + 1.'
              },
              notebookEntry: {
                title: "Tabela ASCII",
                summary: "Convenção padrão que codifica caracteres alfanuméricos em representações numéricas padronizadas."
              }
            },
            challenge: {
              instruction: "Para que serve a Tabela ASCII na computação?",
              options: [
                { text: "Controlar a velocidade das ventoinhas do computador.", correct: false },
                { text: "Padronizar códigos numéricos para que cada letra e símbolo tenham uma tradução universal.", correct: true }
              ],
              explanation: "Muito bem! Da letra 'A' (65) à letra 'Z' (90), tudo segue essa regra clássica."
            }
          },
          {
            id: "p5",
            num: 5,
            title: "O Primeiro Bug da História",
            concept: {
              title: "A mariposa de Grace Hopper",
              text: "Em 1947, a pioneira Grace Hopper encontrou uma mariposa de verdade presa dentro de um computador relé que travou a máquina. Ela colou o inseto no caderno e anotou: 'Primeiro caso de bug encontrado!'.",
              widget: "",
              notebookEntry: {
                title: "História do Bug",
                summary: "Grace Hopper documentou a primeira falha física em 1947 com uma mariposa, originando o termo 'debugar'."
              }
            },
            challenge: {
              instruction: "Quem foi a cientista responsável por popularizar o termo 'Bug'?",
              options: [
                { text: "Uma rainha da Europa antiga que não usava tecnologia.", correct: false },
                { text: "Grace Hopper, a brilhante cientista da computação e almirante da marinha.", correct: true }
              ],
              explanation: "Show de história! Grace Hopper é uma das nossas maiores inspirações no Amelias!"
            }
          }
        ]
      },
      {
        id: "prog_cap2",
        title: "Capítulo 2: Estruturando o Raciocínio",
        levels: [
          {
            id: "p6",
            num: 6,
            title: "Algoritmos Passo a Passo",
            concept: {
              title: "A receita perfeita onde nada fica implícito",
              text: "Um algoritmo é uma sequência finita de passos. Como os computadores são 100% literais, se você não mandar 'abrir a gaveta antes de pegar a colher', o robô vai bater a mão na madeira fechada.",
              widget: "algo_sequencer",
              notebookEntry: {
                title: "Decomposição de Algoritmos",
                summary: "Computadores executam ordens literais. Não pressuponha inteligência ou intuição na máquina."
              }
            },
            challenge: {
              instruction: "O que acontece se uma instrução essencial for esquecida em um algoritmo?",
              options: [
                { text: "O programa falha ou trava, porque computadores não têm bom senso para adivinhar etapas.", correct: true },
                { text: "O computador inventa o passo que falta sozinho sem errar.", correct: false }
              ],
              explanation: "Exato! Toda instrução precisa ser explícita e clara."
            }
          },
          {
            id: "p7",
            num: 7,
            title: "A Ordem das Instruções",
            concept: {
              title: "Sequência é tudo na lógica",
              text: "Computadores leem de cima para baixo, linha por linha. Tentar calçar o tênis antes da meia quebra o resultado do processo, mesmo que as duas ações sejam necessárias.",
              widget: "algo_sequencer",
              notebookEntry: {
                title: "Sequenciamento Linear",
                summary: "A ordem temporal de execução das instruções condiciona o sucesso do processamento de software."
              }
            },
            challenge: {
              instruction: "Por que a ordem das linhas de comando é crucial na programação?",
              options: [
                { text: "Porque o monitor apaga se as linhas não estiverem em ordem alfabética.", correct: false },
                { text: "Porque uma ação que depende da etapa anterior vai falhar se for executada fora de hora.", correct: true }
              ],
              explanation: "Perfeito! Sequência lógica estruturada é o alicerce do código."
            }
          },
          {
            id: "p8",
            num: 8,
            title: "Fluxogramas na Prática",
            concept: {
              title: "Desenhando os caminhos da mente",
              text: "O fluxograma é o mapa do algoritmo. O <strong>Oval</strong> marca Início e Fim. O <strong>Retângulo</strong> representa uma Ação. O <strong>Losango</strong> representa uma Pergunta com duas saídas (Sim ou Não).",
              widget: "algo_sequencer",
              widgetConfig: { flowchart: true },
              notebookEntry: {
                title: "Formas de Fluxograma",
                summary: "Oval para Início/Fim; Retângulo para Ações diretas; Losango para Decisões condicionais."
              }
            },
            challenge: {
              instruction: "Qual formato geométrico é reservado para perguntas de SIM ou NÃO em um fluxograma?",
              options: [
                { text: "O Retângulo (Ação direta).", correct: false },
                { text: "O Losango (Decisão / Condição).", correct: true }
              ],
              explanation: "Isso aí! O losango bifurca o fluxo em dois caminhos possíveis."
            }
          },
          {
            id: "p9",
            num: 9,
            title: "A Decisão: SE e SENÃO",
            concept: {
              title: "O bifurcador mágico de destinos",
              text: "Na programação: <strong>SE</strong> (condição verdadeira), faça o plano A; <strong>SENÃO</strong> (condição falsa), faça o plano B de segurança. É assim que apps tomam decisões inteligentes.",
              widget: "",
              notebookEntry: {
                title: "Estrutura IF/ELSE",
                summary: "Controle de fluxo condicional que permite ao software escolher caminhos alternativos dinamicamente."
              }
            },
            challenge: {
              instruction: "No código: 'SE a bateria for menor que 10%, avise para recarregar; SENÃO, continue tocando música'. Com 80% de bateria, o que o celular faz?",
              options: [
                { text: "Mostra aviso de recarga na mesma hora.", correct: false },
                { text: "Continua tocando música (caminho do SENÃO, pois a bateria não é menor que 10%).", correct: true }
              ],
              explanation: "Sensacional! Você já pensa com a lógica pura dos processadores."
            }
          },
          {
            id: "p10",
            num: 10,
            isBoss: true,
            title: "Mini-Chefe: O Resgate do Robô",
            concept: {
              title: "Guie o robô pelo labirinto!",
              text: "Você precisa levar o robôzinho até a bandeira de vitória sem bater nas paredes de pedra.",
              widget: "",
              notebookEntry: {
                title: "Decomposição Espacial",
                summary: "Mapeamento sequencial de coordenadas e rotações direcionais para agentes autônomos."
              }
            },
            challenge: {
              instruction: "O robô está olhando para o Norte. A bandeira está a Leste após duas quadras. Qual sequência cumpre a rota?",
              options: [
                { text: "1. Girar em círculos infinitamente até acabar a bateria.", correct: false },
                { text: "1. Andar 2 passos para frente / 2. Girar 90 graus à direita / 3. Andar 2 passos.", correct: true }
              ],
              explanation: "VITÓRIA NO MINI-CHEFE! Sua visão espacial e raciocínio sequencial são de mestra!"
            }
          }
        ]
      },
      {
        id: "prog_cap3",
        title: "Capítulo 3: Blocos, Variáveis e Sensores",
        levels: [
          {
            id: "p11",
            num: 11,
            title: "Variáveis (Caixas de Memória)",
            concept: {
              title: "Guardando o que muda com o tempo",
              text: "Pense em uma caixa com uma etiqueta escrita 'PONTOS'. No início ela guarda o número 0. Quando você coleta uma estrela, você joga o 0 fora e coloca o 1 lá dentro. Isso é uma <strong>Variável</strong>.",
              widget: "",
              notebookEntry: {
                title: "Variáveis",
                summary: "Espaços nomeados na memória do computador para guardar dados que podem se transformar durante a execução."
              }
            },
            challenge: {
              instruction: "Para que serve uma Variável em um jogo de celular?",
              options: [
                { text: "Limpar o vidro da tela quando estiver empoeirado.", correct: false },
                { text: "Guardar valores mutáveis como vidas restantes, nome da jogadora ou placar.", correct: true }
              ],
              explanation: "Show! Variáveis alimentam o estado dinâmico de qualquer jogo ou app."
            }
          },
          {
            id: "p12",
            num: 12,
            title: "Loops (Laços de Repetição)",
            concept: {
              title: "A preguiça inteligente da programadora",
              text: "Se você precisa fazer um personagem dar 100 passos, você não vai digitar 'ande 1 passo' cem vezes. Você coloca `REPETIR 100 VEZES [ande 1 passo]`. Código elegante é código conciso!",
              widget: "",
              notebookEntry: {
                title: "Laços de Repetição (Loops)",
                summary: "Estruturas de repetição que executam blocos de código múltiplas vezes economizando linhas e esforço."
              }
            },
            challenge: {
              instruction: "Qual bloco economiza mais linhas de código para desenhar um quadrado de 4 lados iguais?",
              options: [
                { text: "Copiar e colar 400 blocos sem controle.", correct: false },
                { text: "REPETIR 4 VEZES [Andar 100 passos, Girar 90 graus].", correct: true }
              ],
              explanation: "Brilhante! Repetições automatizam o esforço maçante em qualquer linguagem."
            }
          },
          {
            id: "p13",
            num: 13,
            title: "Eventos (Gatilhos)",
            concept: {
              title: "A faísca que acende a fogueira",
              text: "Em programação orientada a eventos, o código fica adormecido até que algo aconteça: um clique na bandeira verde, um toque no botão ou uma tecla apertada. Esse gatilho é o <strong>Evento</strong>.",
              widget: "",
              notebookEntry: {
                title: "Eventos (Event Listeners)",
                summary: "Escutadores de interações físicas do usuário que acionam blocos de código específicos."
              }
            },
            challenge: {
              instruction: "No Scratch, qual bloco serve como o 'Start' oficial da maioria dos jogos?",
              options: [
                { text: "O bloco amarelo: 'Quando a bandeira verde for clicada'.", correct: true },
                { text: "Um bloco vermelho de desligar o computador.", correct: false }
              ],
              explanation: "Isso aí! Sem o evento de partida, os blocos ficam inativos no palco."
            }
          },
          {
            id: "p14",
            num: 14,
            title: "Sensores e Colisões",
            concept: {
              title: "Os cinco sentidos dos personagens",
              text: "Para o seu jogo saber se a Amelia tocou na estrela, o Scratch usa <strong>Sensores</strong>. O computador calcula as coordenadas x e y dos dois desenhos e avisa: 'Colisão detectada!'.",
              widget: "",
              notebookEntry: {
                title: "Detecção de Colisão",
                summary: "Sensores algorítmicos que calculam interseção geométrica entre atores virtuais."
              }
            },
            challenge: {
              instruction: "Como fazemos a pontuação aumentar quando o personagem toca na moeda do jogo?",
              options: [
                { text: "Gritando com o celular bem alto para ele ouvir.", correct: false },
                { text: "SE <tocando em Moeda?> ENTÃO [adicione 1 aos Pontos].", correct: true }
              ],
              explanation: "Sensacional! Essa condição de colisão é a base de todo jogo de ação."
            }
          },
          {
            id: "p15",
            num: 15,
            title: "Condições Compostas (E / OU)",
            concept: {
              title: "Quando a regra exige mais de uma coisa",
              text: "O operador <strong>E</strong> exige que tudo seja verdade (ex: ter a chave E estar no nível 2). O operador <strong>OU</strong> se contenta com qualquer uma (ex: ser sábado OU ser domingo para dormir até tarde).",
              widget: "",
              notebookEntry: {
                title: "Operadores Lógicos (AND / OR)",
                summary: "Conectores lógicos booleanos que combinam múltiplas condições em uma mesma regra."
              }
            },
            challenge: {
              instruction: "Para abrir uma porta secreta que exige: [Chave de Ouro] E [100 Pontos]. O que acontece se a jogadora tiver a chave mas só tiver 50 pontos?",
              options: [
                { text: "A porta explode e o jogo acaba.", correct: false },
                { text: "A porta permanece trancada, porque o operador 'E' exige todas as condições cumpridas.", correct: true }
              ],
              explanation: "Muito bem! O operador E é rigoroso: todas as condições precisam ser verdadeiras."
            }
          }
        ]
      },
      {
        id: "prog_cap4",
        title: "Capítulo 4: Criando Software Real",
        levels: [
          {
            id: "p16",
            num: 16,
            title: "Funções (Seus Próprios Blocos)",
            concept: {
              title: "Construindo suas próprias ferramentas",
              text: "Se você tem uma dança de 10 passos que repete toda hora no jogo, você cria uma <strong>Função</strong> chamada `Dancar()`. Agora, em vez de 10 blocos, você só usa o bloco `Dancar()` quando quiser.",
              widget: "",
              notebookEntry: {
                title: "Funções e Procedimentos",
                summary: "Blocos de código reutilizáveis com nome próprio que reduzem redundância e aumentam clareza."
              }
            },
            challenge: {
              instruction: "Qual é o principal benefício de criar Funções personalizadas no código?",
              options: [
                { text: "Gastar menos energia da bateria do aparelho.", correct: false },
                { text: "Reaproveitar um conjunto de comandos pelo nome sem ter que redigitar tudo de novo.", correct: true }
              ],
              explanation: "Show! O princípio DRY (Don't Repeat Yourself - Não se repita) é mandamento de programadora sênior."
            }
          },
          {
            id: "p17",
            num: 17,
            title: "Listas e Inventários",
            concept: {
              title: "A mochila de dados",
              text: "Uma variável comum guarda só uma coisa. Uma <strong>Lista (ou Array)</strong> é uma mochila que guarda vários itens organizados por número: 1. Espada, 2. Poção, 3. Escudo, 4. Girassol.",
              widget: "",
              notebookEntry: {
                title: "Vetores e Listas (Arrays)",
                summary: "Estruturas lineares de dados que armazenam coleções inteiras de elementos indexados por número."
              }
            },
            challenge: {
              instruction: "Em um aplicativo de compras, onde ficam guardados os 5 itens que você adicionou no carrinho?",
              options: [
                { text: "Em uma variável de texto que só aceita uma palavra.", correct: false },
                { text: "Em uma Lista (Array) de itens que pode crescer conforme você adiciona produtos.", correct: true }
              ],
              explanation: "Na mosca! Arrays são as coleções ordenadas que sustentam a internet moderna."
            }
          },
          {
            id: "p18",
            num: 18,
            title: "O Trio Sagrado da Web",
            concept: {
              title: "A trinca que constrói todo site",
              text: "<strong>HTML</strong> é o esqueleto (o texto, os títulos). <strong>CSS</strong> é a maquiagem (as cores, sombras, fontes bonitas). <strong>JavaScript</strong> é o músculo (o que faz mexer, tocar sons e calcular).",
              widget: "",
              notebookEntry: {
                title: "Arquitetura Frontend",
                summary: "HTML para marcação semântica, CSS para estilização e apresentação, JavaScript para comportamento e dinamismo."
              }
            },
            challenge: {
              instruction: "Qual das três linguagens é a responsável por dar cores, fontes e estilo visual ao site do Amelias?",
              options: [
                { text: "HTML.", correct: false },
                { text: "CSS (Cascading Style Sheets).", correct: true },
                { text: "Inglês arcaico.", correct: false }
              ],
              explanation: "Isso aí! O CSS é a sua paleta de tintas na web."
            }
          },
          {
            id: "p19",
            num: 19,
            title: "A Arte de Depurar (Debug)",
            concept: {
              title: "Erros são degraus de aprendizado",
              text: "Toda programadora experiente erra todos os dias. O que separa uma Amelia de alguém que desiste é a curiosidade: ler a mensagem de erro, isolar a linha defeituosa e comemorar o conserto!",
              widget: "",
              notebookEntry: {
                title: "Depuração (Debugging)",
                summary: "Metodologia investigativa e paciente para identificar, reproduzir e isolar bugs no software."
              }
            },
            challenge: {
              instruction: "Quando seu código não funcionar de primeira, qual é a atitude correta de uma verdadeira Amelia em Tech?",
              options: [
                { text: "Respirar fundo, ler linha por linha com calma, encontrar a falha e comemorar o acerto.", correct: true },
                { text: "Achar que tecnologia não é para você e fechar o computador com raiva.", correct: false }
              ],
              explanation: "Exatamente! Resiliência e calma fazem parte do DNA de quem cria o futuro."
            }
          },
          {
            id: "p20",
            num: 20,
            isBoss: true,
            title: "CHEFE SUPREMO: O Jogo das Amelias",
            concept: {
              title: "A consagração da Arquiteta de Software!",
              text: "Você viajou do código binário ao Scratch, dominou algoritmos, fluxogramas, variáveis, colisões e o ecossistema da web.",
              widget: "",
              notebookEntry: {
                title: "Mestrado em Engenharia de Software",
                summary: "Domínio integrado de algoritmos, lógica booleana, depuração, vetores e arquitetura computacional."
              }
            },
            challenge: {
              instruction: "Para montar o jogo definitivo no Scratch com início, desafio, vitória e som, qual estrutura resume seu projeto?",
              options: [
                { text: "Um monte de blocos soltos sem bandeira de início que não reagem a nada.", correct: false },
                { text: "Bandeira verde zera pontos ➡️ Loop checa colisões e vidas ➡️ Condição de vitória (10 pontos) toca música e encerra!", correct: true }
              ],
              explanation: "PARABÉNS AMELIA! Você concluiu a jornada completa de 100 fases e dominou as ferramentas que constroem o mundo digital!"
            }
          }
        ]
      }
    ]
  }
};

// ==========================================================================
// CONEXÃO DAS 100 FASES: PÍLULAS INTERATIVAS + DESAFIOS MÃO NA MASSA!
// ==========================================================================

const levelWidgetsMap = {
  // ------------------------ 1. DESIGN (d1–d20) ------------------------
  d1: {
    widget: 'ui_bug_hunter',
    widgetConfig: {
      title: 'DESIGN QUE RESOLVE PROBLEMAS',
      subtitle: 'Toque nos 3 pontos confusos para tornar este app fácil de usar:',
      bugs: [
        { brokenHtml: '<div class="p-2 rounded bg-gray-100 text-[10px] text-gray-500">Botão vago: "Clique"</div>', fixedHtml: '<div class="p-2 rounded-lg bg-[#4c4e80] text-[#fbd45c] text-[10px] font-heading font-bold">✓ "Abrir Minhas Aulas"</div>' },
        { brokenHtml: '<div class="p-2 rounded bg-gray-100 text-[10px] text-gray-500">Menu escondido em 5 subpastas</div>', fixedHtml: '<div class="p-2 rounded-lg bg-emerald-50 border border-emerald-400 text-emerald-800 text-[10px] font-bold">✓ Menu direto no rodapé!</div>' },
        { brokenHtml: '<div class="p-2 rounded bg-gray-100 text-[10px] text-gray-500">Aviso: "ERRO 0x8842"</div>', fixedHtml: '<div class="p-2 rounded-lg bg-rose-50 border border-[#e1345e] text-[#e1345e] text-[10px] font-bold">✓ "Ops! Sem internet. Tente de novo!"</div>' }
      ]
    },
    challengeType: 'ui_fix',
    challengeInstruction: 'Conserte os 2 pontos confusos deste app tocando neles:',
    challengeConfig: {
      bugs: [
        { brokenHtml: '<div class="p-2 rounded bg-gray-100 text-[10px] text-gray-500">Botão sem contexto: "Ir"</div>', fixedHtml: '<div class="p-2 rounded bg-[#e1345e] text-white text-[10px] font-bold">✓ "Ver meu Perfil"</div>' },
        { brokenHtml: '<div class="p-2 rounded bg-gray-100 text-[10px] text-gray-500">Texto técnico: "NullPointer 500"</div>', fixedHtml: '<div class="p-2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">✓ "Algo falhou, tente de novo!"</div>' }
      ]
    }
  },
  d2: {
    widget: 'contrast_lab',
    widgetConfig: { mode: 'contrast', sampleText: 'Olá, Amelia! Esse botão dá pra ler no sol?' },
    challengeType: 'palette_build',
    challengeInstruction: 'Teste as opções abaixo e aplique a paleta de MÁXIMO contraste para ler ao ar livre:',
    challengeConfig: {
      pairs: [
        { bg: '#ffffff', fg: '#fadaa3', label: 'Branco + Amarelo Pastel', good: false },
        { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo Escuro + Amarelo Vibrante', good: true },
        { bg: '#d1d5db', fg: '#ffffff', label: 'Cinza Claro + Branco', good: false }
      ]
    }
  },
  d3: {
    widget: 'color_wheel',
    widgetConfig: { mode: 'psychology', title: 'PSICOLOGIA DAS CORES', subtitle: 'Toque em cada cor para sentir a emoção que ela transmite:' },
    challengeType: 'palette_build',
    challengeInstruction: 'Aplique a paleta que transmite confiança e tecnologia para um aplicativo de estudos:',
    challengeConfig: {
      pairs: [
        { bg: '#ef4444', fg: '#fde047', label: 'Vermelho Urgência + Amarelo', good: false },
        { bg: '#4c4e80', fg: '#ffffff', label: 'Roxo Tecnologia + Branco', good: true },
        { bg: '#fef08a', fg: '#ffffff', label: 'Amarelo Claro + Branco', good: false }
      ]
    }
  },
  d4: {
    widget: 'color_wheel',
    widgetConfig: { mode: 'complementary', title: 'CÍRCULO CROMÁTICO', subtitle: 'Toque nas fatias para ver as duplas opostas (complementares):' },
    challengeType: 'palette_build',
    challengeInstruction: 'Monte e aplique uma paleta com CORES COMPLEMENTARES reais (opostas no círculo):',
    challengeConfig: {
      pairs: [
        { bg: '#3b82f6', fg: '#f97316', label: 'Azul + Laranja (Opostas!)', good: true },
        { bg: '#3b82f6', fg: '#60a5fa', label: 'Azul Escuro + Azul Claro', good: false },
        { bg: '#e1345e', fg: '#f43f5e', label: 'Rosa + Rosa Avermelhado', good: false }
      ]
    }
  },
  d5:  { widget: 'typography_lab', widgetConfig: { phrase: 'Amelias em Tech: o futuro é delas!' } },
  d6: {
    widget: 'button_sandbox',
    widgetConfig: { mode: 'normal', title: 'ANATOMIA DO BOTÃO (CTA)', ctaLabel: 'COMEÇAR AGORA', feedbackGood: '✓ Botão nítido, grande e com verbo de ação claro!' },
    challengeType: 'ui_fix',
    challengeInstruction: 'Toque para consertar estes 2 botões problemáticos:',
    challengeConfig: {
      bugs: [
        { brokenHtml: '<div class="p-1 bg-white text-gray-300 border border-gray-200 text-[9px] text-center">botão invisível</div>', fixedHtml: '<div class="p-2.5 rounded-xl bg-[#e1345e] text-white font-heading font-bold text-xs text-center">✓ SALVAR PROJETO</div>' },
        { brokenHtml: '<div class="p-2 bg-gray-100 text-[10px] text-gray-600 text-center">Botão: "Executar Procedimento #09"</div>', fixedHtml: '<div class="p-2.5 rounded-xl bg-[#4c4e80] text-[#fbd45c] font-heading font-bold text-xs text-center">✓ COMEÇAR AULA</div>' }
      ]
    }
  },
  d7:  { widget: 'icon_matcher' },
  d8: {
    widget: 'spacing_slider',
    challengeType: 'ui_fix',
    challengeInstruction: 'Conserte os 2 cards sem respiro tocando neles:',
    challengeConfig: {
      bugs: [
        { brokenHtml: '<div class="p-0 border border-red-400 bg-red-50 text-[10px]">Texto colado na borda 0px!</div>', fixedHtml: '<div class="p-3 rounded-xl border border-emerald-400 bg-emerald-50 text-[10px] font-bold">✓ Agora com 12px de respiro!</div>' },
        { brokenHtml: '<div class="p-0 border border-red-400 bg-red-50 text-[10px]">Botões grudados sem espaço!</div>', fixedHtml: '<div class="p-3 rounded-xl border border-emerald-400 bg-emerald-50 text-[10px] font-bold">✓ Espaçamento elegante entre itens!</div>' }
      ]
    }
  },
  d9: {
    widget: 'contrast_lab',
    widgetConfig: { mode: 'dark', sampleText: 'Qual modo é mais confortável à noite?' },
    challengeType: 'palette_build',
    challengeInstruction: 'Escolha e aplique a paleta ideal para economizar bateria OLED em Modo Escuro:',
    challengeConfig: {
      pairs: [
        { bg: '#ffffff', fg: '#000000', label: 'Fundo Branco Brilhante (Modo Claro)', good: false },
        { bg: '#181617', fg: '#eee6db', label: 'Fundo Preto OLED + Texto Bege', good: true },
        { bg: '#262324', fg: '#3f3f46', label: 'Cinza Escuro + Cinza Quase Igual', good: false }
      ]
    }
  },
  d10: {
    widget: 'ui_bug_hunter',
    widgetConfig: {
      title: 'MINI-CHEFE: AUDITORIA VISUAL',
      subtitle: 'Corrija os 3 erros graves desta tela de aplicativo:',
      bugs: [
        { brokenHtml: '<div style="background:#fff; color:#e5e7eb;" class="p-2 rounded-lg text-[11px] font-bold">Título cinza quase invisível</div>', fixedHtml: '<div style="background:#4c4e80; color:#fbd45c;" class="p-2 rounded-lg text-[11px] font-heading font-black">✓ Alto contraste aprovado!</div>' },
        { brokenHtml: '<div class="text-[9px] text-gray-700 border border-red-300 bg-red-50 p-0">SEM RESPIRO COLADO NA BORDA</div>', fixedHtml: '<div class="text-[10px] text-gray-700 bg-purple-50 rounded-xl p-2.5 border border-purple-200">✓ Espaçamento confortável!</div>' },
        { brokenHtml: '<div class="flex justify-end"><span class="bg-gray-300 text-gray-600 text-[7px] px-1 py-0.5 rounded">ok</span></div>', fixedHtml: '<div class="w-full py-2 rounded-xl bg-[#e1345e] text-white font-heading font-black text-[10px] text-center shadow">✓ CONTINUAR (ÁREA DO POLEGAR)</div>' }
      ]
    },
    challengeType: 'design_freeform',
    challengeInstruction: 'Crie uma nova tela para o app: experimente as cores do fundo, dos botões e dos textos até chegar a uma combinação que você goste. Você pode testar quantas vezes quiser!',
    challengeConfig: {
      defaults: { background: '#eee6db', accent: '#4c4e80', text: '#262324' }
    }
  },
  d11: {
    widget: 'ai_detector',
    widgetConfig: {
      target: 'find_real',
      title: 'UI VERSUS UX',
      prompt: 'Qual relato mostra um BOM UX (experiência), não só aparência?',
      cards: [
        { label: 'App A', text: 'Consegui pagar a conta em 2 toques, sem travar e com confirmação clara.', isFake: false, note: '✓ Isso é UX excelente: rápido, confiável e sem estresse!' },
        { label: 'App B', text: 'Tem cores lindas e brilhos neon, mas fecha sozinho toda vez que abro o menu.', isFake: true, note: '✗ Esse tem bom UI, mas péssimo UX!' }
      ]
    }
  },
  d12: {
    widget: 'contrast_lab',
    widgetConfig: { mode: 'a11y', sampleText: 'Tecnologia acessível inclui todo mundo!' },
    challengeType: 'palette_build',
    challengeInstruction: 'Escolha uma paleta ACESSÍVEL até para pessoas com daltonismo:',
    challengeConfig: {
      pairs: [
        { bg: '#10b981', fg: '#ef4444', label: 'Verde + Vermelho (conflito comum!)', good: false },
        { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo Escuro + Amarelo Vivo', good: true },
        { bg: '#fef08a', fg: '#ffffff', label: 'Amarelo Claro + Branco', good: false }
      ]
    }
  },
  d13: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'cumprir a Regra dos 3 Cliques', steps: [
      { id: 'r3', text: 'Clique 3: Assistir à aula', order: 3 },
      { id: 'r1', text: 'Clique 1: Abrir o app', order: 1 },
      { id: 'r2', text: 'Clique 2: Escolher a Jornada', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Monte um fluxo rápido de 3 cliques para baixar um PDF:',
    challengeConfig: {
      steps: [
        { id: 'c3', text: 'Clique 3: Baixar PDF', order: 3 },
        { id: 'c1', text: 'Clique 1: Abrir Caderno', order: 1 },
        { id: 'c2', text: 'Clique 2: Tocar na Ficha', order: 2 }
      ]
    }
  },
  d14: { widget: 'wireframe_toggle', widgetConfig: { subtitle: 'Veja como o rascunho em preto e branco vira o app final:' } },
  d15: { widget: 'button_sandbox', widgetConfig: { mode: 'micro' } },
  d16: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'fazer um bom Onboarding', steps: [
      { id: 'o3', text: 'Liberar o acesso ao jogo', order: 3 },
      { id: 'o1', text: 'Dar boas-vindas acolhedoras', order: 1 },
      { id: 'o2', text: 'Mostrar o objetivo em 1 frase', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene a jornada perfeita de boas-vindas para uma nova aluna:',
    challengeConfig: {
      steps: [
        { id: 'ob3', text: 'Abrir a primeira trilha interativa', order: 3 },
        { id: 'ob1', text: 'Cumprimentar pelo @ dela', order: 1 },
        { id: 'ob2', text: 'Deixar personalizar o avatar 2D', order: 2 }
      ]
    }
  },
  d17: { widget: 'responsive_lab' },
  d18: {
    widget: 'button_sandbox',
    widgetConfig: { mode: 'dark_pattern' },
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 padrões escuros (armadilhas) desta tela manipuladora:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Botão gigante verde: "ASSINAR PLANO CARO"', bad: false },
        { text: 'Link cinza minúsculo: "não, quero continuar ignorante"', bad: true },
        { text: 'Caixa já marcada escondida cobrando taxa extra todo mês', bad: true }
      ]
    }
  },
  d19: {
    widget: 'color_wheel',
    widgetConfig: { mode: 'system', title: 'DESIGN SYSTEM AMELIAS', subtitle: 'Toque em cada token oficial para ver onde ele é usado no app:' },
    challengeType: 'palette_build',
    challengeInstruction: 'Selecione a paleta oficial do Design System do Amelias em Tech:',
    challengeConfig: {
      pairs: [
        { bg: '#16a34a', fg: '#86efac', label: 'Verde Floresta + Verde Claro', good: false },
        { bg: '#4c4e80', fg: '#fbd45c', label: 'Roxo (#4c4e80) + Amarelo (#fbd45c)', good: true },
        { bg: '#78350f', fg: '#d97706', label: 'Marrom + Laranja', good: false }
      ]
    }
  },
  d20: {
    widget: 'ui_bug_hunter',
    widgetConfig: {
      title: 'CHEFE SUPREMO: ESTÚDIO DE DESIGN',
      subtitle: 'Explore os elementos de uma interface e veja como cada escolha transforma a experiência:',
      bugs: [
        { brokenHtml: '<div class="p-2 rounded bg-yellow-100 text-yellow-200 text-[10px] font-bold">Texto sem contraste</div>', fixedHtml: '<div class="p-2 rounded-xl bg-[#4c4e80] text-[#fbd45c] text-[10px] font-bold">✓ Contraste legível</div>' },
        { brokenHtml: '<div class="p-1 border text-[9px]">Botão minúsculo</div>', fixedHtml: '<div class="p-2 rounded-xl bg-[#e1345e] text-white text-[10px] font-bold">✓ Botão confortável</div>' }
      ]
    },
    challengeType: 'design_supreme',
    challengeInstruction: 'Crie uma tela para um aplicativo de estudos. Escolha cores, adicione componentes e organize sua própria interface. Experimente até ficar do jeito que você imaginou!',
    challengeConfig: {
      defaults: { background: '#eee6db', accent: '#4c4e80', text: '#262324' },
      title: 'Meu cantinho de estudos'
    }
  },

  // ------------------------ 2. IA (ia1–ia20) ------------------------
  ia1: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'MÁGICA OU PADRÃO?',
    prompt: 'Como uma IA identifica uma foto de girassol?',
    cards: [
      { label: 'Ideia A', text: 'Calcula padrões de cores amarelas e formas circulares após ver milhões de fotos.', isFake: false, note: '✓ Correto! IA aprende com exemplos numéricos.' },
      { label: 'Ideia B', text: 'Tem um jardim secreto dentro do chip e sente o cheiro da flor.', isFake: true, note: '✗ Mito! Máquinas não cheiram nem sentem.' }
    ]
  }},
  ia2: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'TESTE DE IA GENERATIVA', subtitle: 'Monte um pedido de criação inédita:', chips: [
      { text: 'Crie uma história curta', tag: 'CRIAÇÃO', bad: false },
      { text: 'sobre uma garota inventora', tag: 'TEMA', bad: false },
      { text: 'em tom divertido.', tag: 'ESTILO', bad: false },
      { text: 'faz de qualquer jeito aí', tag: 'VAGO', bad: true }
    ]},
    challengeType: 'prompt_build',
    challengeInstruction: 'Monte um comando de IA Generativa para criar um poema sobre ciência (mínimo 3 blocos bons, sem o ruim):',
    challengeConfig: {
      minGood: 3,
      chips: [
        { text: 'Escreva um poema curto', tag: 'CRIAÇÃO', bad: false },
        { text: 'inspirado em Katherine Johnson', tag: 'TEMA', bad: false },
        { text: 'com rimas alegres.', tag: 'ESTILO', bad: false },
        { text: 'escreve qualquer bobagem', tag: 'VAGO', bad: true }
      ]
    }
  },
  ia3: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'VISÃO COMPUTACIONAL',
    prompt: 'Qual explicação descreve um filtro facial real?',
    cards: [
      { label: 'Explicação A', text: 'Mapeia pontos dos olhos, nariz e boca em tempo real na câmera.', isFake: false, note: '✓ Isso! São coordenadas geométricas rápidas.' },
      { label: 'Explicação B', text: 'Chuta uma posição aleatória e torce para acertar o rosto.', isFake: true, note: '✗ Mito! Se fosse sorte, os óculos iriam para a parede.' }
    ]
  }},
  ia4: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'DADOS DE TREINO',
    prompt: 'Um robô só viu fotos de carros pretos. O que pode dar errado?',
    cards: [
      { label: 'Cenário A', text: 'Pode falhar ao ver um carro amarelo porque nunca treinou com essa cor.', isFake: false, note: '✓ Exato! Dados limitados geram IA limitada.' },
      { label: 'Cenário B', text: 'Vai adivinhar todas as cores do arco-íris por telepatia.', isFake: true, note: '✗ Alucinação! IA não tem telepatia.' }
    ]
  }},
  ia5: {
    widget: 'ai_detector',
    widgetConfig: { target: 'find_fake' },
    challengeType: 'phishing_spot',
    challengeInstruction: 'A IA gerou este texto sobre computadores antigos. Toque nas 2 ALUCINAÇÕES (mentiras):',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Ada Lovelace criou o primeiro algoritmo no século XIX.', bad: false },
        { text: 'Ela programava direto no TikTok pelo Wi-Fi em 1843.', bad: true },
        { text: 'Grace Hopper popularizou o termo "Bug" em 1947.', bad: false },
        { text: 'Os primeiros computadores funcionavam movidos a suco de laranja.', bad: true }
      ]
    }
  },
  ia6: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'FÓRMULA DO PROMPT', subtitle: 'Monte os 4 pilares (Papel + Tarefa + Estilo + Cores):', chips: [
      { text: 'Atue como ilustradora sênior,', tag: 'PAPEL', bad: false },
      { text: 'crie o logo de um girassol', tag: 'TAREFA', bad: false },
      { text: 'em flat design vetorial', tag: 'ESTILO', bad: false },
      { text: 'usando roxo e amarelo.', tag: 'CORES', bad: false },
      { text: 'desenha algo bonito', tag: 'VAGO', bad: true }
    ]},
    challengeType: 'prompt_build',
    challengeInstruction: 'Monte o prompt de 4 blocos para criar o mascote do Amelias:',
    challengeConfig: {
      minGood: 3,
      chips: [
        { text: 'Você é designer de jogos,', tag: 'PAPEL', bad: false },
        { text: 'desenhe uma garota tech', tag: 'TAREFA', bad: false },
        { text: 'com fone gatinho e paleta roxa.', tag: 'ESTILO', bad: false },
        { text: 'faz rápido aí', tag: 'VAGO', bad: true }
      ]
    }
  },
  ia7: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'ENGENHARIA REVERSA VISUAL', subtitle: 'Escolha os termos fotográficos que geram imagem realista:', chips: [
      { text: 'Foto de uma cientista jovem', tag: 'SUJEITO', bad: false },
      { text: 'com iluminação suave de estúdio,', tag: 'LUZ', bad: false },
      { text: 'lente 85mm e foco nítido.', tag: 'CÂMERA', bad: false },
      { text: 'coloca bem legal mesmo', tag: 'VAGO', bad: true }
    ]},
    challengeType: 'prompt_build',
    challengeInstruction: 'Monte o comando fotográfico perfeito para um retrato realista:',
    challengeConfig: {
      minGood: 3,
      chips: [
        { text: 'Retrato realista de programadora,', tag: 'SUJEITO', bad: false },
        { text: 'luz natural de janela,', tag: 'LUZ', bad: false },
        { text: 'fundo desfocado e foco nítido.', tag: 'CÂMERA', bad: false },
        { text: 'qualquer qualidade serve', tag: 'VAGO', bad: true }
      ]
    }
  },
  ia8: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'CONTROLE DE TEMPERATURA',
    prompt: 'Você quer escrever código sem erros. Qual temperatura escolher?',
    cards: [
      { label: 'Temperatura 0.1', text: 'Mais exata, lógica e previsível — ideal para programação!', isFake: false, note: '✓ Acertou! Baixa temperatura evita invenções.' },
      { label: 'Temperatura 1.0', text: 'Super criativa e aleatória — inventa comandos que não existem.', isFake: true, note: '✗ Risco! Alta temperatura quebra códigos.' }
    ]
  }},
  ia9: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'PERSONAS DE IA', subtitle: 'Defina quem está te ensinando:', chips: [
      { text: 'Aja como mentora paciente,', tag: 'PERSONA', bad: false },
      { text: 'explique lógica de programação', tag: 'TAREFA', bad: false },
      { text: 'com exemplos do cotidiano.', tag: 'CONTEXTO', bad: false },
      { text: 'fala aí qualquer coisa', tag: 'VAGO', bad: true }
    ]},
    challengeType: 'prompt_build',
    challengeInstruction: 'Monte o comando definindo uma Persona clara para estudar matemática:',
    challengeConfig: {
      minGood: 3,
      chips: [
        { text: 'Aja como professora paciente,', tag: 'PERSONA', bad: false },
        { text: 'ensine frações passo a passo', tag: 'TAREFA', bad: false },
        { text: 'usando fatias de pizza.', tag: 'EXEMPLO', bad: false },
        { text: 'manda a resposta seca', tag: 'RUIM', bad: true }
      ]
    }
  },
  ia10: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'MINI-CHEFE: ESTÚDIO DE PROMPTS', subtitle: 'Experimente construir e melhorar seus próprios comandos para a IA.' },
    challengeType: 'ia_prompt_studio',
    challengeInstruction: 'Crie um prompt que ajude você a estudar uma matéria difícil. Preencha os campos, teste diferentes ideias e veja o comando ganhar forma:',
    challengeConfig: {}
  },
  ia11: {
    widget: 'ai_detector',
    widgetConfig: {
      target: 'find_fake',
      title: 'DETETIVE DE DEEPFAKE',
      prompt: 'Qual vídeo tem maior sinal de manipulação por IA?',
      cards: [
        { label: 'Vídeo A', text: 'Canal oficial verificado, voz e sombras naturais, lábios sincronizados.', isFake: false, note: '✗ Parece legítimo! Ainda assim, cheque a fonte.' },
        { label: 'Vídeo B', text: 'Piscar estranho, voz metálica pedindo Pix urgente e borda borrada no rosto.', isFake: true, note: '✓ Achou o Deepfake! Urgência + falha visual denunciam.' }
      ]
    },
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 sinais de que um vídeo recebido no grupo pode ser um Deepfake:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Borda do rosto tremida e piscar artificial', bad: true },
        { text: 'Voz robótica pedindo dinheiro com pressa', bad: true },
        { text: 'Publicado no jornal oficial com fontes checadas', bad: false }
      ]
    }
  },
  ia12: { widget: 'ai_detector', widgetConfig: {
    target: 'find_fake',
    title: 'CAÇA AO VIÉS ALGORÍTMICO',
    prompt: 'Qual resultado mostra preconceito aprendido pela IA?',
    cards: [
      { label: 'Resultado A', text: 'Mostrar engenheiras, médicas e cientistas de diversas cores e origens.', isFake: false, note: '✗ Esse é diverso e justo!' },
      { label: 'Resultado B', text: 'Gerar sempre um homem ao pedir "foto de chefe de tecnologia".', isFake: true, note: '✓ Achou o viés! Por isso precisamos de mais mulheres criando IA.' }
    ]
  }},
  ia13: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'DIREITOS AUTORAIS',
    prompt: 'Qual uso da IA respeita quem desenhou primeiro?',
    cards: [
      { label: 'Atitude A', text: 'Usar a IA como rascunho de ideias e dar crédito quando usar base licenciada.', isFake: false, note: '✓ Ético e transparente!' },
      { label: 'Atitude B', text: 'Copiar o estilo exato de uma ilustradora sem permissão e vender como seu.', isFake: true, note: '✗ Antiético! Desrespeita o trabalho autoral.' }
    ]
  }},
  ia14: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'SEU COFRE NA IA', flags: [
      { id: 'iaf1', label: 'Endereço residencial', text: 'Moro na Rua das Flores, nº 120, apto 4', hint: 'Nunca digite seu endereço em chats públicos de IA!' },
      { id: 'iaf2', label: 'Senha pessoal', text: 'Minha senha do e-mail é Sol@2026', hint: 'Senhas JAMAIS devem ir para prompts.' },
      { id: 'iaf3', label: 'Documento real', text: 'Meu CPF é 123.456.789-00', hint: 'Documentos pessoais ficam fora da IA!' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 dados que você NUNCA deve escrever em chats de IA:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Meu endereço e o nome da minha escola', bad: true },
        { text: 'Me explique como funciona a tabela ASCII', bad: false },
        { text: 'Minha senha do Instagram é Estrela#99', bad: true }
      ]
    }
  },
  ia15: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'TESTE DE TURING',
    prompt: 'Qual mensagem parece ter sido escrita por um humano real?',
    cards: [
      { label: 'Mensagem A', text: 'Caramba, hoje perdi o ônibus na chuva e cheguei ensopada, que ódio kkk', isFake: false, note: '✓ Cheia de vivência real e espontaneidade humana.' },
      { label: 'Mensagem B', text: 'Certamente! Aqui estão 5 razões estruturadas sobre precipitação e transporte urbano.', isFake: true, note: '✗ Cara de robô! Formalidade excessiva denuncia o modelo.' }
    ]
  }},
  ia16: {
    widget: 'web_trio_lab',
    widgetConfig: { title: 'PROTÓTIPO GERADO COM IA', siteTitle: 'App das Amelias', siteDesc: 'Criado a partir do meu prompt para a IA!', buttonLabel: 'Testar App' },
    challengeType: 'prompt_build',
    challengeInstruction: 'Monte o prompt certo para gerar a página do seu aplicativo com IA:',
    challengeConfig: {
      minGood: 3,
      chips: [
        { text: 'Crie uma página responsiva', tag: 'ESTRUTURA', bad: false },
        { text: 'com paleta roxa e amarela', tag: 'VISUAL', bad: false },
        { text: 'e botão interativo de curtir.', tag: 'AÇÃO', bad: false },
        { text: 'faz um site feio', tag: 'RUIM', bad: true }
      ]
    }
  },
  ia17: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'o agente autônomo concluir a tarefa', steps: [
      { id: 'ag3', text: 'Testar e corrigir erros', order: 3 },
      { id: 'ag1', text: 'Planejar as subtarefas', order: 1 },
      { id: 'ag2', text: 'Executar cada etapa', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene o ciclo real de trabalho de um Agente Autônomo:',
    challengeConfig: {
      steps: [
        { id: 'a3', text: 'Revisar e entregar resultado', order: 3 },
        { id: 'a1', text: 'Quebrar objetivo em metas', order: 1 },
        { id: 'a2', text: 'Pesquisar e executar ações', order: 2 }
      ]
    }
  },
  ia18: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'IA PARA O BEM',
    prompt: 'Qual destes é um impacto positivo real da IA?',
    cards: [
      { label: 'Projeto A', text: 'Detectar focos de queimada na floresta cedo via satélite para salvar vidas.', isFake: false, note: '✓ Ciência e propósito andando juntos!' },
      { label: 'Projeto B', text: 'Criar boatos falsos para assustar a população nas redes.', isFake: true, note: '✗ Uso nocivo! Tecnologia deve proteger.' }
    ]
  }},
  ia19: { widget: 'prompt_lab', widgetConfig: { title: 'AUTORIA HUMANA', subtitle: 'Use a IA como apoio, não para substituir você:', chips: [
    { text: 'Me ajude a revisar', tag: 'APOIO', bad: false },
    { text: 'uma ideia original minha', tag: 'AUTORIA', bad: false },
    { text: 'sem fazer tudo por mim.', tag: 'AUTONOMIA', bad: false },
    { text: 'faz minha prova inteira', tag: 'ERRO', bad: true }
  ]}},
  ia20: {
    widget: 'prompt_lab',
    widgetConfig: { title: 'CHEFE SUPREMO: LABORATÓRIO DE PROJETOS COM IA', subtitle: 'Imagine uma solução com IA que possa melhorar a vida de alguém.' },
    challengeType: 'ia_project_studio',
    challengeInstruction: 'Desenhe seu próprio projeto social com IA. Defina o problema, quem será ajudado, como a solução funciona e como ela respeita as pessoas. Você decide os detalhes:',
    challengeConfig: {}
  },

  // ------------------------ 3. DADOS (dat1–dat20) ------------------------
  dat1: { widget: 'feed_algorithm_sim', widgetConfig: {
    title: 'PEGADA DIGITAL EM AÇÃO',
    topics: [
      { key: 'musica', label: 'Música', icon: '🎧', initial: 30 },
      { key: 'jogos', label: 'Jogos', icon: '🎮', initial: 30 },
      { key: 'arte', label: 'Arte', icon: '🎨', initial: 20 },
      { key: 'estudo', label: 'Estudo', icon: '📚', initial: 20 }
    ],
    cards: [
      { topic: 'musica', icon: '🎧', title: 'Playlist nova para focar', desc: 'Você abriu 3 vezes essa semana.' },
      { topic: 'jogos', icon: '🎮', title: 'Dica de Roblox Studio', desc: 'Criando mapas com amigas.' },
      { topic: 'arte', icon: '🎨', title: 'Pixel Art com 16 cores', desc: 'Desenhando um girassol digital.' },
      { topic: 'estudo', icon: '📚', title: 'Resumo rápido de lógica', desc: 'Dura apenas 1 minuto!' }
    ]
  }},
  dat2: {
    widget: 'logic_gates',
    widgetConfig: { title: 'DADO BOOLEANO', mode: 'AND', labelA: 'Dado: True', labelB: 'Ativo: 1', actionText: 'VALIDAR' },
    challengeType: 'logic_door',
    challengeInstruction: 'Ligue os dois interruptores booleanos (VERDADEIRO) para validar o registro:',
    challengeConfig: { mode: 'AND', labelA: 'Aluna Cadastrada', labelB: 'Presença Confirmada', targetOpen: true }
  },
  dat3: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'ONDE A NUVEM MORA?',
    prompt: 'Qual explicação sobre a "Nuvem" é verdadeira?',
    cards: [
      { label: 'Ideia A', text: 'Galpões reais refrigerados (Data Centers) com milhares de servidores ligados 24h.', isFake: false, note: '✓ Exato! A nuvem é bem física e gasta bastante energia.' },
      { label: 'Ideia B', text: 'Vapor de água no céu que guarda suas fotos quando chove.', isFake: true, note: '✗ Mito! "Nuvem" é só um apelido bonito para servidores remotos.' }
    ]
  }},
  dat4: {
    widget: 'algo_sequencer',
    widgetConfig: { title: 'CICLO INPUT → OUTPUT', taskName: 'tirar uma foto no celular', steps: [
      { id: 'io3', text: 'OUTPUT: Foto aparece na tela', order: 3 },
      { id: 'io1', text: 'INPUT: Dedo toca no botão câmera', order: 1 },
      { id: 'io2', text: 'PROCESSO: Sensor transforma luz em pixels', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene o ciclo real de Input → Processamento → Output ao pesquisar no Google:',
    challengeConfig: {
      steps: [
        { id: 'g3', text: 'OUTPUT: Lista de links na tela', order: 3 },
        { id: 'g1', text: 'INPUT: Digitar palavra e dar Enter', order: 1 },
        { id: 'g2', text: 'PROCESSO: Servidor busca respostas', order: 2 }
      ]
    }
  },
  dat5: { widget: 'feed_algorithm_sim', widgetConfig: {
    title: 'DADOS EM TEMPO REAL (WAZE)',
    likeLabel: 'Rota Livre',
    skipLabel: 'Engarrafou',
    topics: [
      { key: 'av', label: 'Avenida', icon: '🛣️', initial: 35 },
      { key: 'centro', label: 'Centro', icon: '🏙️', initial: 25 },
      { key: 'escola', label: 'Escola', icon: '🏫', initial: 25 },
      { key: 'parque', label: 'Parque', icon: '🌳', initial: 15 }
    ],
    cards: [
      { topic: 'av', icon: '🛣️', title: 'Avenida Principal', desc: 'Celulares passando a 50 km/h.' },
      { topic: 'centro', icon: '🏙️', title: 'Rua do Centro', desc: 'Carros parando perto do semáforo.' },
      { topic: 'escola', icon: '🏫', title: 'Entrada da Escola', desc: 'Pico de movimento às 12h.' },
      { topic: 'parque', icon: '🌳', title: 'Contorno do Parque', desc: 'Fluxo leve e constante.' }
    ]
  }},
  dat6: { widget: 'feed_algorithm_sim', widgetConfig: {
    title: 'ALGORITMO DO TIKTOK',
    topics: [
      { key: 'ciencia', label: 'Ciência', icon: '🚀', initial: 25 },
      { key: 'gatos', label: 'Gatos', icon: '🐱', initial: 25 },
      { key: 'danca', label: 'Dança', icon: '💃', initial: 35 },
      { key: 'fofoca', label: 'Fofoca', icon: '🔥', initial: 15 }
    ],
    cards: [
      { topic: 'ciencia', icon: '🚀', title: 'Como um foguete pousa de ré!', desc: 'Vídeo de 45s sobre espaço.' },
      { topic: 'fofoca', icon: '🔥', title: 'Briga polêmica nos comentários!', desc: 'Feito para reter você pela raiva.' },
      { topic: 'gatos', icon: '🐱', title: 'Gatinho pulando no sofá', desc: 'Fofura pura de 15 segundos.' },
      { topic: 'danca', icon: '💃', title: 'Trend viral da semana', desc: 'Coreografia com música chicletinha.' }
    ]
  }},
  dat7: { widget: 'feed_algorithm_sim', widgetConfig: {
    title: 'TESTE DA BOLHA',
    likeLabel: 'Concordo',
    skipLabel: 'Ignorar',
    topics: [
      { key: 'igual', label: 'Só Igual', icon: '🫧', initial: 55 },
      { key: 'novo', label: 'Ideia Nova', icon: '🌍', initial: 15 },
      { key: 'cienc', label: 'Fatos', icon: '🔬', initial: 15 },
      { key: 'arte', label: 'Cultura', icon: '🎭', initial: 15 }
    ],
    cards: [
      { topic: 'igual', icon: '🫧', title: 'Opinião idêntica à sua', desc: 'Confortável, mas fecha sua bolha!' },
      { topic: 'novo', icon: '🌍', title: 'Perspectiva de outro país', desc: 'Amplia sua visão de mundo!' },
      { topic: 'cienc', icon: '🔬', title: 'Pesquisa com dados reais', desc: 'Quebra mitos com evidências.' },
      { topic: 'arte', icon: '🎭', title: 'História de outra cultura', desc: 'Fura a bolha com criatividade!' }
    ]
  }},
  dat8: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'RASTRO DOS COOKIES', flags: [
      { id: 'ck1', label: 'Cookie de rastreio', text: 'Permitir rastreamento em 140 sites parceiros', hint: 'Esses cookies seguem você para mostrar anúncios!' },
      { id: 'ck2', label: 'Compartilhamento', text: 'Vender histórico de buscas para anunciantes', hint: 'Atenção: seus interesses viram mercadoria.' },
      { id: 'ck3', label: 'Localização', text: 'Coletar GPS mesmo com o app fechado', hint: 'Permissão desnecessária que expõe sua rotina.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 rastreadores invasivos deste aviso de cookies:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Cookie essencial para manter sua conta logada', bad: false },
        { text: 'Compartilhar tudo com 200 anunciantes externos', bad: true },
        { text: 'Rastrear compras fora deste site', bad: true }
      ]
    }
  },
  dat9: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'O PREÇO DO "GRATUITO"', flags: [
      { id: 'gr1', label: 'Atenção à venda', text: 'Exibir anúncios personalizados o dia inteiro', hint: 'Sua atenção paga a conta do app grátis.' },
      { id: 'gr2', label: 'Perfil comportamental', text: 'Mapear horários que você fica mais ansiosa', hint: 'Usado para enviar notificações que prendem você.' },
      { id: 'gr3', label: 'Rede de dados', text: 'Cruzar cliques com outros 30 aplicativos', hint: 'Sempre revise as configurações de privacidade!' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Identifique as 2 formas como um "app gratuito" lucra com você:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Anúncios ultra-direcionados com base nos seus cliques', bad: true },
        { text: 'Vender perfis de comportamento e interesses', bad: true },
        { text: 'Projeto educacional aberto sem anúncios (como o Amelias)', bad: false }
      ]
    }
  },
  dat10: {
    widget: 'feed_algorithm_sim',
    widgetConfig: {
      title: 'MINI-CHEFE: RESGATE DA BASE DE DADOS',
      subtitle: 'Investigue registros antes de confiar nos resultados.'
    },
    challengeType: 'data_cleaning_lab',
    challengeInstruction: 'Revise os registros fictícios. Retire apenas os que estão duplicados ou incompletos e mantenha os registros válidos:',
    challengeConfig: {
      records: [
        { id: 'R-101', name: 'Lia', interest: 'Design', hours: '3 h', issue: '' },
        { id: 'R-102', name: 'Bia', interest: 'Programação', hours: '5 h', issue: '' },
        { id: 'R-103', name: 'Nina', interest: 'Dados', hours: '2 h', issue: '' },
        { id: 'R-102', name: 'Bia', interest: 'Programação', hours: '5 h', issue: 'Registro duplicado' },
        { id: 'R-105', name: 'Maya', interest: '', hours: '4 h', issue: 'Campo de interesse vazio' },
        { id: 'R-106', name: 'Eva', interest: 'Segurança', hours: '6 h', issue: '' }
      ],
      removeIndexes: [3, 4]
    }
  },
  dat11: { widget: 'chart_lab', widgetConfig: { mode: 'toggle_honest' } },
  dat12: { widget: 'chart_lab', widgetConfig: { mode: 'women_tech' } },
  dat13: { widget: 'stats_outlier_lab' },
  dat14: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'TESTE DE AMOSTRAGEM',
    prompt: 'Qual pesquisa representa melhor uma escola com 1.000 estudantes?',
    cards: [
      { label: 'Pesquisa A', text: '150 estudantes sorteados de todas as turmas, turnos e idades.', isFake: false, note: '✓ Amostra diversa e confiável!' },
      { label: 'Pesquisa B', text: 'Apenas as 3 melhores amigas sentadas na mesma mesa.', isFake: true, note: '✗ Amostra viciada! Não representa a escola inteira.' }
    ]
  }},
  dat15: { widget: 'ai_detector', widgetConfig: {
    target: 'find_fake',
    title: 'CORRELAÇÃO VS CAUSA',
    prompt: 'Qual afirmação comete o erro clássico da estatística?',
    cards: [
      { label: 'Frase A', text: 'No calor, vendas de sorvete e idas à praia aumentam por causa do sol.', isFake: false, note: '✗ Essa é verdadeira! Existe um fator comum real.' },
      { label: 'Frase B', text: 'Tomar sorvete faz o sol nascer mais forte e queima a pele.', isFake: true, note: '✓ Achou o erro de causalidade! Duas coisas juntas não causam uma à outra.' }
    ]
  }},
  dat16: { widget: 'chart_lab', widgetConfig: {
    mode: 'toggle_honest',
    title: 'RETROSPECTIVA DO SPOTIFY',
    subtitle: 'Pop teve 120h ouvidas e Rock teve 115h. Veja o efeito da escala:',
    labelA: 'Pop (120h)', labelB: 'Rock (115h)',
    hCropA: 88, hCropB: 20, hHonA: 88, hHonB: 84,
    axisCrop: '125h|118h|112h', axisHon: '125h|60h|0h',
    insightBad: 'Cortando em 112h parece que você só ouviu Pop — mas foi quase empate!',
    insightGood: '✓ Começando do 0h, a retrospectiva mostra seu gosto eclético real!'
  }},
  dat17: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'VIOLAÇÕES DA LGPD', flags: [
      { id: 'lg1', label: 'Sem transparência', text: 'Usaremos seus dados como quisermos sem avisar', hint: 'A LGPD exige explicação clara da finalidade!' },
      { id: 'lg2', label: 'Sem exclusão', text: 'Você nunca poderá apagar sua conta daqui', hint: 'A LGPD garante o direito de excluir seus dados.' },
      { id: 'lg3', label: 'Sem consentimento', text: 'Marcamos "aceito vender tudo" por você', hint: 'O consentimento precisa ser livre e explícito.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nas 2 cláusulas ILEGAIS segundo a LGPD brasileira:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Permitir que você apague sua conta e dados quando quiser', bad: false },
        { text: 'Proibir exclusão de dados para sempre', bad: true },
        { text: 'Vender CPF e telefone sem seu consentimento', bad: true }
      ]
    }
  },
  dat18: {
    widget: 'logic_gates',
    widgetConfig: { title: 'CHAVE PRIMÁRIA SQL', mode: 'AND', labelA: 'ID Aluna', labelB: 'ID Nota', actionText: 'UNIR TABELAS' },
    challengeType: 'logic_door',
    challengeInstruction: 'Ative as duas chaves correspondentes para cruzar a tabela de Alunas com a de Notas:',
    challengeConfig: { mode: 'AND', labelA: 'ID da Aluna', labelB: 'Matrícula Igual', targetOpen: true }
  },
  dat19: { widget: 'chart_lab', widgetConfig: { mode: 'line_vs_pie' } },
  dat20: {
    widget: 'chart_lab',
    widgetConfig: { mode: 'line_vs_pie', title: 'CHEFE SUPREMO: CONTE UMA HISTÓRIA COM DADOS' },
    challengeType: 'data_story_builder',
    challengeInstruction: 'Escolha um conjunto de dados, experimente uma visualização e conte o que os números mostram. Os dados são fictícios e servem para praticar:',
    challengeConfig: {}
  },

  // ------------------------ 4. SEGURANÇA (seg1–seg20) ------------------------
  seg1: {
    widget: 'password_sim',
    widgetConfig: { mode: 'strength', title: 'TESTE UMA SENHA FRACA', subtitle: 'Experimente digitar "123456" ou um nome simples para ver o perigo:', placeholder: 'Teste: 123456' },
    challengeType: 'password_build',
    challengeInstruction: 'Teste criar uma senha que NÃO seja quebrada em segundos (chegue ao nível verde!):',
    challengeConfig: { minScore: 7 }
  },
  seg2: {
    widget: 'password_sim',
    widgetConfig: { mode: 'strength', title: 'CRIE UMA SENHA DE 4.000 ANOS', subtitle: 'Monte uma frase-passe com maiúscula, número e símbolo (!, #):', placeholder: 'Ex: Girassol#2026!Tech' },
    challengeType: 'password_build',
    challengeInstruction: 'Construa uma frase-passe de teste que alcance "Mais de 4.800 ANOS!" no escudo:',
    challengeConfig: { minScore: 7 }
  },
  seg3: { widget: 'password_sim', widgetConfig: { mode: 'brute_force' } },
  seg4: {
    widget: 'logic_gates',
    widgetConfig: { title: 'FECHADURA DUPLA (2FA)', mode: 'AND', labelA: 'Senha Certa', labelB: 'Código 2FA', actionText: 'LIBERAR LOGIN' },
    challengeType: 'logic_door',
    challengeInstruction: 'Libere o acesso seguro ativando os 2 fatores de autenticação (Senha + Código):',
    challengeConfig: { mode: 'AND', labelA: 'Senha Correta', labelB: 'Código 2FA do Celular', targetOpen: true }
  },
  seg5: {
    widget: 'password_sim',
    widgetConfig: { mode: 'reuse' },
    challengeType: 'password_build',
    challengeInstruction: 'Crie uma senha EXCLUSIVA e forte apenas para o seu e-mail principal:',
    challengeConfig: { minScore: 7 }
  },
  seg6: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'CAÇA AO PHISHING' },
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 sinais de Phishing neste e-mail falso:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Remetente: premios-urgente99@mailfalso.com', bad: true },
        { text: 'Link oficial acessado digitando no navegador', bad: false },
        { text: 'Clique em http://banco-atualiza-agora.xyz em 5 minutos!', bad: true }
      ]
    }
  },
  seg7: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'GOLPE DO WHATSAPP', flags: [
      { id: 'w1', label: 'Número novo', text: 'Oi filha, número novo! Salva aí.', hint: 'Sempre confirme ligando para o número antigo.' },
      { id: 'w2', label: 'Pressa extrema', text: 'Preciso de um Pix AGORA, não posso falar!', hint: 'Urgência impede você de pensar com calma.' },
      { id: 'w3', label: 'Conta de terceiro', text: 'Manda para o CPF de outra pessoa desconhecida', hint: 'Clássico sinal de golpe do WhatsApp!' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nas 2 pistas de golpe nesta conversa de WhatsApp:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Foto copiada em número desconhecido pedindo Pix já', bad: true },
        { text: 'Chave Pix no nome de um estranho qualquer', bad: true },
        { text: 'Ligar para a pessoa conhecida para confirmar a voz', bad: false }
      ]
    }
  },
  seg8: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'ARMADILHA DE JOGOS', flags: [
      { id: 'rb1', label: 'Promessa milagrosa', text: 'GANHE 10.000 ROBUX GRÁTIS EM 1 MINUTO!', hint: 'Nenhuma empresa oficial dá moeda grátis assim.' },
      { id: 'rb2', label: 'Pedido de senha', text: 'Digite seu login e senha do jogo abaixo', hint: 'Nunca entregue sua senha fora do app oficial!' },
      { id: 'rb3', label: 'Link suspeito', text: 'http://free-robux-agora-vip.xyz', hint: 'Extensões estranhas e nomes falsos denunciam o golpe.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 golpes clássicos em jogos online:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Site externo pedindo sua senha em troca de 5.000 diamantes', bad: true },
        { text: 'Comprar na loja oficial dentro do aplicativo com autorização dos pais', bad: false },
        { text: 'Link encurtado no chat prometendo skin rara grátis', bad: true }
      ]
    }
  },
  seg9: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'WI-FI DA PRAÇA',
    prompt: 'Qual atitude é mais segura em um Wi-Fi público aberto?',
    cards: [
      { label: 'Atitude A', text: 'Evitar abrir banco ou digitar senhas importantes nessa rede.', isFake: false, note: '✓ Muito bem! Use o 4G ou Wi-Fi de casa para dados sensíveis.' },
      { label: 'Atitude B', text: 'Comprar roupas com cartão de crédito em uma rede sem senha.', isFake: true, note: '✗ Arriscado! Alguém na mesma rede pode espiar o tráfego.' }
    ]
  }},
  seg10: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'MINI-CHEFE: LINK FALSO', flags: [
      { id: 'lk1', label: 'Domínio falso', text: 'http://instagram-verificacao-aluna.net/login', hint: 'O único domínio oficial é instagram.com!' },
      { id: 'lk2', label: 'Sem HTTPS', text: 'Conexão não segura (HTTP sem cadeado)', hint: 'Sites oficiais usam HTTPS criptografado.' },
      { id: 'lk3', label: 'Ameaça falsa', text: 'Seu perfil será excluído hoje se não clicar!', hint: 'Ameaça urgente = isca de phishing.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'MINI-CHEFE: Toque nos 2 links FALSOS e perigosos abaixo:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'https://www.ameliasemtech.com.br', bad: false },
        { text: 'http://amelias-premio-urgente.xyz/cpf', bad: true },
        { text: 'http://instagram-ajuda-senha.net', bad: true }
      ]
    }
  },
  seg11: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'METADADOS EXIF', flags: [
      { id: 'ex1', label: 'GPS ligado', text: 'Latitude: -19.9167 | Longitude: -43.9345', hint: 'Coordenadas exatas podem revelar sua rua!' },
      { id: 'ex2', label: 'Data e hora', text: 'Tirada: 14:22 em frente à porta de casa', hint: 'Metadados mostram quando e onde você estava.' },
      { id: 'ex3', label: 'Aparelho', text: 'Dispositivo: Smartphone pessoal da aluna', hint: 'Desative a localização nas configurações da câmera.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 metadados ocultos que podem revelar onde você mora:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Coordenadas exatas de GPS na câmera ligada', bad: true },
        { text: 'Cor amarela do girassol desenhado', bad: false },
        { text: 'Endereço salvo automaticamente no arquivo original', bad: true }
      ]
    }
  },
  seg12: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'STORIES SEM RISCO', flags: [
      { id: 'st1', label: 'Uniforme visível', text: 'Foto mostrando o nome da escola no peito', hint: 'Evite expor a escola em perfis abertos.' },
      { id: 'st2', label: 'Tempo real', text: 'Sticker: "Chegando agora sozinha na praça!"', hint: 'Poste locais só depois de já ter ido embora.' },
      { id: 'st3', label: 'Placa da rua', text: 'Fundo com número da casa e nome da rua', hint: 'Sempre cheque o fundo antes de publicar!' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Toque nos 2 descuidos perigosos ao postar um Story em conta aberta:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Mostrar fachada da casa com número e nome da rua', bad: true },
        { text: 'Postar desenho feito no caderno em cima da mesa', bad: false },
        { text: 'Marcar localização em tempo real andando sozinha', bad: true }
      ]
    }
  },
  seg13: { widget: 'ai_detector', widgetConfig: {
    target: 'find_fake',
    title: 'ENGENHARIA SOCIAL',
    prompt: 'Qual abordagem é um ataque de manipulação psicológica?',
    cards: [
      { label: 'Mensagem A', text: 'Estranho simpático finge ser do suporte e pede seu código de 6 dígitos do SMS.', isFake: true, note: '✓ Achou o golpe! Nunca passe códigos de verificação para ninguém.' },
      { label: 'Mensagem B', text: 'Aviso dentro do próprio app pedindo para ativar o 2FA nas configurações.', isFake: false, note: '✗ Essa é legítima dentro do app oficial!' }
    ]
  }},
  seg14: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'PERMISSÕES ABUSIVAS', flags: [
      { id: 'pr1', label: 'Permissão absurda', text: 'App "Lanterna" pede acesso aos seus Contatos', hint: 'Lanterna não precisa saber quem são suas amigas!' },
      { id: 'pr2', label: 'Microfone oculto', text: 'App "Calculadora" pede acesso ao Microfone', hint: 'Negue permissões que não fazem sentido.' },
      { id: 'pr3', label: 'GPS constante', text: 'Jogo offline pede Localização o tempo todo', hint: 'Recuse ou desinstale o app suspeito.' }
    ]},
    challengeType: 'phishing_spot',
    challengeInstruction: 'Você instalou um jogo offline de quebra-cabeça. Toque nas 2 permissões ABUSIVAS:',
    challengeConfig: {
      totalBad: 2,
      items: [
        { text: 'Acesso permanente ao seu microfone e gravações', bad: true },
        { text: 'Salvar pontuação local no próprio jogo', bad: false },
        { text: 'Ler todos os contatos da sua agenda telefônica', bad: true }
      ]
    }
  },
  seg15: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'MITO DA ABA ANÔNIMA',
    prompt: 'O que é VERDADE sobre a navegação anônima?',
    cards: [
      { label: 'Frase A', text: 'Ela apenas não salva o histórico no seu próprio celular ou PC.', isFake: false, note: '✓ Verdade! Ótima para usar em computador compartilhado.' },
      { label: 'Frase B', text: 'Ela te deixa 100% invisível para sites, Wi-Fi e operadora.', isFake: true, note: '✗ Mito! Provedores e sites continuam vendo seu acesso.' }
    ]
  }},
  seg16: { widget: 'ai_detector', widgetConfig: {
    target: 'find_real',
    title: 'CHAPÉU BRANCO VS PRETO',
    prompt: 'Qual ação é de uma Hacker Ética (White Hat)?',
    cards: [
      { label: 'Ação A', text: 'Encontrar uma falha com autorização e avisar a empresa para proteger todo mundo.', isFake: false, note: '✓ Profissão incrível e super bem paga!' },
      { label: 'Ação B', text: 'Invadir o perfil da colega para ler conversas privadas.', isFake: true, note: '✗ Crime cibernético (Black Hat)! Nunca faça isso.' }
    ]
  }},
  seg17: {
    widget: 'cipher_lab',
    challengeType: 'cipher_build',
    challengeInstruction: 'Mova a chave da Cifra de César para "+3" para criptografar "OI" em código secreto ("RL"):',
    challengeConfig: { plain: 'OI', targetShift: 3 }
  },
  seg18: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'reagir a um vazamento de dados', steps: [
      { id: 'vz3', text: 'Ativar a verificação em 2 fatores (2FA)', order: 3 },
      { id: 'vz1', text: 'Trocar imediatamente a senha vazada', order: 1 },
      { id: 'vz2', text: 'Trocar em outros sites que usavam a mesma senha', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene o plano de defesa após descobrir que um site vazou senhas:',
    challengeConfig: {
      steps: [
        { id: 'dv3', text: 'Ligar o 2FA (dupla etapa)', order: 3 },
        { id: 'dv1', text: 'Alterar a senha no site afetado', order: 1 },
        { id: 'dv2', text: 'Garantir senhas únicas nos outros apps', order: 2 }
      ]
    }
  },
  seg19: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'participar de um Bug Bounty ético', steps: [
      { id: 'bb3', text: 'Receber reconhecimento ou prêmio', order: 3 },
      { id: 'bb1', text: 'Encontrar uma falha dentro das regras', order: 1 },
      { id: 'bb2', text: 'Reportar em sigilo para a empresa', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Coloque em ordem a atuação ética de uma caçadora de recompensas (Bug Bounty):',
    challengeConfig: {
      steps: [
        { id: 'be3', text: 'Aguardar correção e receber prêmio', order: 3 },
        { id: 'be1', text: 'Testar apenas sistemas autorizados', order: 1 },
        { id: 'be2', text: 'Enviar relatório privado à equipe', order: 2 }
      ]
    }
  },
  seg20: {
    widget: 'phishing_inspector',
    widgetConfig: { title: 'CHEFE: AUDITORIA DE SMS', flags: [
      { id: 'bs1', label: 'SMS de banco falso', text: 'CARTÃO BLOQUEADO! Clique já para não perder tudo', hint: 'Urgência + medo = marca registrada de golpe.' },
      { id: 'bs2', label: 'Link fraudulento', text: 'http://banco-seguro-agora-pix.com', hint: 'Nunca clique em links de SMS; abra o app oficial!' },
      { id: 'bs3', label: 'Pedido de senha', text: 'Confirme sua senha de 6 dígitos no site', hint: 'Nenhum banco pede sua senha por link de SMS.' }
    ]},
    challengeType: 'security_incident_command',
    challengeInstruction: 'CHEFE SUPREMO: Assuma a central de resposta a incidentes. Investigue o que aconteceu, tome decisões seguras e proteja sua comunidade.',
    challengeConfig: {}
  },

  // ------------------------ 5. PROGRAMAÇÃO (p1–p20) ------------------------
  p1: {
    widget: 'binary_bulbs',
    widgetConfig: { bits: [8, 4, 2, 1], target: 5 },
    challengeType: 'binary_build',
    challengeInstruction: 'Acenda as lâmpadas certas para formar exatamente o número 7 em binário:',
    challengeConfig: { bits: [8, 4, 2, 1], target: 7 }
  },
  p2: {
    widget: 'binary_bulbs',
    widgetConfig: { bits: [8, 4, 2, 1], target: 3 },
    challengeType: 'binary_build',
    challengeInstruction: 'Acenda as lâmpadas para representar o número 9 em binário (Ligado = 1):',
    challengeConfig: { bits: [8, 4, 2, 1], target: 9 }
  },
  p3: {
    widget: 'binary_bulbs',
    widgetConfig: { bits: [4, 2, 1], target: 6 },
    challengeType: 'binary_build',
    challengeInstruction: 'Usando 3 bits (+4, +2, +1), forme o número 6 (código 110):',
    challengeConfig: { bits: [4, 2, 1], target: 6 }
  },
  p4: {
    widget: 'ascii_lab',
    challengeType: 'binary_build',
    challengeInstruction: 'A letra A corresponde a 65 na tabela ASCII. Use as 8 lâmpadas do byte para montar 01000001, acendendo 64 + 1.',
    challengeConfig: { bits: [128, 64, 32, 16, 8, 4, 2, 1], target: 65 }
  },
  p5: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'depurar um erro como Grace Hopper', steps: [
      { id: 'bg3', text: 'Consertar e testar novamente', order: 3 },
      { id: 'bg1', text: 'Notar que o programa falhou', order: 1 },
      { id: 'bg2', text: 'Investigar onde está o bug', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene o processo histórico de depuração (debugging):',
    challengeConfig: {
      steps: [
        { id: 'gh3', text: 'Remover a falha e rodar o teste', order: 3 },
        { id: 'gh1', text: 'Observar o erro acontecer', order: 1 },
        { id: 'gh2', text: 'Isolar a peça defeituosa', order: 2 }
      ]
    }
  },
  p6: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'fazer um pão com manteiga', steps: [
      { id: 'pm3', text: 'Passar a manteiga no pão', order: 3 },
      { id: 'pm1', text: 'Abrir o pacote de pão', order: 1 },
      { id: 'pm2', text: 'Pegar a faca e abrir a manteiga', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene o algoritmo literal para preparar um copo de suco:',
    challengeConfig: {
      steps: [
        { id: 'sc3', text: 'Despejar o líquido dentro do copo', order: 3 },
        { id: 'sc1', text: 'Colocar o copo direito em cima da mesa', order: 1 },
        { id: 'sc2', text: 'Abrir a tampa da garrafa', order: 2 }
      ]
    }
  },
  p7: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'calçar o tênis sem bugar', steps: [
      { id: 'tn3', text: 'Amarrar o cadarço', order: 3 },
      { id: 'tn1', text: 'Colocar a meia no pé', order: 1 },
      { id: 'tn2', text: 'Enfiar o pé dentro do tênis', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Ordene na sequência certa para fazer uma chamada de vídeo sem bug:',
    challengeConfig: {
      steps: [
        { id: 'vd3', text: 'Tocar no botão de câmera', order: 3 },
        { id: 'vd1', text: 'Desbloquear o celular', order: 1 },
        { id: 'vd2', text: 'Abrir o contato da amiga', order: 2 }
      ]
    }
  },
  p8: {
    widget: 'algo_sequencer',
    widgetConfig: { flowchart: true, taskName: 'montar um fluxograma correto', steps: [
      { id: 'fx3', text: 'Oval: FIM', order: 3 },
      { id: 'fx1', text: 'Oval: INÍCIO', order: 1 },
      { id: 'fx2', text: 'Losango: Decisão (SIM/NÃO)', order: 2 }
    ]},
    challengeType: 'algo_order',
    challengeInstruction: 'Monte a estrutura padrão de um fluxograma do início ao fim:',
    challengeConfig: {
      flowchart: true,
      steps: [
        { id: 'fl4', text: 'Oval: FIM', order: 4 },
        { id: 'fl2', text: 'Retângulo: Ler senha', order: 2 },
        { id: 'fl1', text: 'Oval: INÍCIO', order: 1 },
        { id: 'fl3', text: 'Losango: Senha correta?', order: 3 }
      ]
    }
  },
  p9: {
    widget: 'logic_gates',
    widgetConfig: { title: 'CONDIÇÃO SE / OU', mode: 'OR', labelA: 'Sol', labelB: 'Calor', actionText: 'IR À PRAIA' },
    challengeType: 'logic_door',
    challengeInstruction: 'Com a regra OU (basta UMA verdadeira), abra o caminho da praia ligando apenas o Sol:',
    challengeConfig: { mode: 'OR', labelA: 'Dia de Sol', labelB: 'Feriado', targetOpen: true }
  },
  p10: {
    widget: 'robot_maze',
    widgetConfig: { targetRoute: ['up','up','up','up','right','right','right','right'] },
    challengeType: 'robot_maze',
    challengeInstruction: 'MINI-CHEFE: programe o robô para atravessar o labirinto e alcançar o cristal. Teste os comandos até encontrar o caminho!',
    challengeConfig: { start: [4,0], goal: [0,2], walls: [[1,0],[1,1],[2,3],[3,3],[3,4]], targetRoute: ['up','up','right','right','up','up'], challengeLayout: 'sequencer' }
  },
  p11: {
    widget: 'variable_box_lab',
    widgetConfig: { varName: 'pontos' },
    challengeType: 'variable_build',
    challengeInstruction: 'Use os botões (+10 e +1) para fazer a variável "pontos" guardar exatamente o valor 12:',
    challengeConfig: { varName: 'pontos', startVal: 0, targetVal: 12 }
  },
  p12: {
    widget: 'robot_maze',
    widgetConfig: { loopMode: true, targetRoute: ['up','up','up','up','right','right','right','right'] },
    challengeType: 'robot_maze',
    challengeInstruction: 'Use repetições para programar o robô: repita 4 vezes o comando para cima e depois 4 vezes o comando para a direita, até alcançar o cristal.',
    challengeConfig: { loopMode: true, start: [4,4], goal: [1,0], walls: [[3,3],[2,3],[1,3],[3,1],[2,1]], targetRoute: ['left','left','up','up','up','left','left'], challengeLayout: 'loop' }
  },
  p13: {
    widget: 'button_sandbox',
    widgetConfig: { mode: 'event' },
    challengeType: 'code_fix',
    challengeInstruction: 'Este script nunca começa porque está sem o evento inicial correto. Toque na linha com bug:',
    challengeConfig: {
      lines: [
        { code: 'sem_evento_inicial(); // o código dorme!', isBug: true },
        { code: 'pontos = 0;', isBug: false },
        { code: 'mostrarPersonagem();', isBug: false }
      ]
    }
  },
  p14: {
    widget: 'logic_gates',
    widgetConfig: { title: 'SENSOR DE COLISÃO', mode: 'AND', labelA: 'Tocou Estrela', labelB: 'Jogo Ativo', actionText: '+1 PONTO' },
    challengeType: 'logic_door',
    challengeInstruction: 'Simule uma colisão válida: ative "Tocou Moeda" E "Jogo Ativo" ao mesmo tempo:',
    challengeConfig: { mode: 'AND', labelA: 'Tocou Moeda', labelB: 'Jogo Ativo', targetOpen: true }
  },
  p15: {
    widget: 'logic_gates',
    widgetConfig: { title: 'PORTA COM E / OU', mode: 'AND', labelA: 'Chave de Ouro', labelB: '100 Pontos', actionText: 'ABRIR PORTA' },
    challengeType: 'logic_door',
    challengeInstruction: 'A porta exige [Chave] E [Nível 5]. Abra a porta com as duas condições verdadeiras:',
    challengeConfig: { mode: 'AND', labelA: 'Chave', labelB: 'Nível 5', targetOpen: true }
  },
  p16: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'criar e usar uma Função', steps: [
      { id: 'fn3', text: 'Chamar Dancar() quando precisar', order: 3 },
      { id: 'fn1', text: 'Dar um nome claro para a função', order: 1 },
      { id: 'fn2', text: 'Guardar os blocos repetidos dentro dela', order: 2 }
    ]},
    challengeType: 'code_fix',
    challengeInstruction: 'Alguém esqueceu de chamar a função "Pular()" pelo nome correto. Toque na linha com erro:',
    challengeConfig: {
      lines: [
        { code: 'function Pular() { moverY(20); }', isBug: false },
        { code: 'Pular(); // funciona!', isBug: false },
        { code: 'Pular_Errado(); // não existe!', isBug: true }
      ]
    }
  },
  p17: {
    widget: 'array_lab',
    challengeType: 'array_build',
    challengeInstruction: 'Use push() e pop() para montar uma mochila com exatamente 3 itens que inclua "Estrela":',
    challengeConfig: { initial: ['Girassol'], options: ['Escudo', 'Estrela', 'Gema'], mustInclude: 'Estrela', targetLength: 3 }
  },
  p18: {
    widget: 'web_trio_lab',
    widgetConfig: { title: 'O TRIO DA WEB', siteTitle: 'Oi, mundo!', siteDesc: 'Esse é o meu site.', buttonLabel: 'Curtir' },
    challengeType: 'code_fix',
    challengeInstruction: 'Encontre a linha de CSS escrita com erro que deixou o título sem cor:',
    challengeConfig: {
      lines: [
        { code: '<h1>Amelias em Tech</h1>', isBug: false },
        { code: 'h1 { cor-errada-assim: #fbd45c; }', isBug: true },
        { code: 'button { background: #e1345e; }', isBug: false }
      ]
    }
  },
  p19: {
    widget: 'code_bug_hunter',
    challengeType: 'code_fix',
    challengeInstruction: 'Toque na linha de código que tem o bug clássico de "=" em vez de "==":',
    challengeConfig: {
      lines: [
        { code: 'let pontos = 0;', isBug: false },
        { code: 'pontos = pontos + 1;', isBug: false },
        { code: 'se (pontos = 10) vencer(); // bug!', isBug: true }
      ]
    }
  },
  p20: {
    widget: 'algo_sequencer',
    widgetConfig: { taskName: 'montar o jogo completo no Scratch', steps: [
      { id: 'jg3', text: 'Se Pontos = 10 → Tocar música e vencer!', order: 3 },
      { id: 'jg1', text: 'Bandeira verde → Zerar Pontos', order: 1 },
      { id: 'jg2', text: 'Loop Sempre → Checar colisões', order: 2 }
    ]},
    challengeType: 'game_builder_supreme',
    challengeInstruction: 'CHEFE SUPREMO: Construa e execute o jogo das Amelias usando os blocos de programação que aprendeu!',
    challengeConfig: {
      title: 'O JOGO DAS AMELIAS',
      goal: 'Colete 3 cristais para vencer!',
      blocks: [
        { id: 'start', label: 'Quando clicar na bandeira verde', group: 'INÍCIO', color: '#4c4e80', description: 'Começa uma nova partida e prepara o placar.' },
        { id: 'reset', label: 'Definir Pontos = 0', group: 'VARIÁVEL', color: '#4c4e80', description: 'Zera a pontuação antes de começar.' },
        { id: 'loop', label: 'Sempre verificar colisões', group: 'REPETIÇÃO', color: '#e1345e', description: 'O jogo continua verificando se o personagem encostou em um cristal.' },
        { id: 'touch', label: 'Se tocar no cristal: somar 1 ponto', group: 'CONDIÇÃO + AÇÃO', color: '#e1345e', description: 'Cada cristal coletado aumenta a variável Pontos.' },
        { id: 'win', label: 'Se Pontos = 3: tocar som de vitória e parar', group: 'CONDIÇÃO FINAL', color: '#d6a900', description: 'Quando atingir a meta, o jogo mostra a vitória e termina.' }
      ],
      solution: ['start', 'reset', 'loop', 'touch', 'win']
    }
  }
};

// Injeta widgets, configurações e desafios interativos nas 100 fases!
Object.keys(journeysData).forEach(jKey => {
  journeysData[jKey].chapters.forEach(chap => {
    chap.levels.forEach(lvl => {
      // Correção automática de chave (d3 tinha q: em vez de instruction:)
      if (lvl.challenge && lvl.challenge.q && !lvl.challenge.instruction) {
        lvl.challenge.instruction = lvl.challenge.q;
      }
      const mapped = levelWidgetsMap[lvl.id];
      if (mapped) {
        lvl.concept.widget = mapped.widget;
        if (mapped.widgetConfig) {
          lvl.concept.widgetConfig = mapped.widgetConfig;
        }
        if (mapped.challengeType) {
          lvl.challenge.challengeType = mapped.challengeType;
        }
        if (mapped.challengeConfig) {
          lvl.challenge.challengeConfig = mapped.challengeConfig;
        }
        if (mapped.challengeInstruction) {
          lvl.challenge.instruction = mapped.challengeInstruction;
        }
      }
    });
  });
});