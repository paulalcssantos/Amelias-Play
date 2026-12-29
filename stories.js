/**
 * ==========================================================================
 * AMELIAS PLAY | BANCO DE HEROÍNAS & GERADOR DE STORIES 9:16 (1080×1920)
 * Identidade: Amelias em Tech (por Paula Luiza)
 * Regra: Português correto e acentuado. Apenas Amelia/Amelias sem acento.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. BANCO DAS MULHERES PIONEIRAS E CONTEMPORÂNEAS
// --------------------------------------------------------------------------
const heroinesDatabase = [
  {
    id: "ada_lovelace",
    name: "Ada Lovelace",
    years: "1815 – 1852",
    tag: "A 1ª PROGRAMADORA",
    role: "Mãe da Programação de Computadores",
    achievement: "Escreveu em 1843 o primeiro algoritmo da história humana para ser processado por uma máquina analítica.",
    quote: "A máquina pode fazer qualquer coisa que saibamos como ordená-la a executar.",
    photo: "assets/img/ada.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Ada_Lovelace_portrait.jpg?width=480",
    accentColor: "#e1345e"
  },
  {
    id: "hedy_lamarr",
    name: "Hedy Lamarr",
    years: "1914 – 2000",
    tag: "INVENTORA DO WI-FI",
    role: "Pioneira das Comunicações Sem Fio",
    achievement: "Patenteou o sistema de salto de frequência que serviu de alicerce para o Wi-Fi, Bluetooth e GPS modernos.",
    quote: "Espero que o meu trabalho sirva para abrir portas a todas as mulheres.",
    photo: "assets/img/hedy.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Hedy_lamarr_p9.jpg?width=480",
    accentColor: "#fbd45c"
  },
  {
    id: "grace_hopper",
    name: "Grace Hopper",
    years: "1906 – 1992",
    tag: "RAINHA DOS CÓDIGOS",
    role: "Criadora dos Compiladores & Almirante",
    achievement: "Criou o primeiro compilador da história, impulsionou o COBOL e popularizou o termo mundial 'Bug'.",
    quote: "A frase mais perigosa de todas é: 'Nós sempre fizemos as coisas assim'.",
    photo: "assets/img/grace.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Grace_Hopper.jpg?width=480",
    accentColor: "#4c4e80"
  },
  {
    id: "katherine_johnson",
    name: "Katherine Johnson",
    years: "1918 – 2020",
    tag: "MATEMÁTICA DA NASA",
    role: "Cientista Espacial & Calculista",
    achievement: "Seus cálculos manuais de trajetória orbital foram indispensáveis para levar a humanidade em segurança à Lua.",
    quote: "Goste do que faz e então você dará o seu melhor todos os dias.",
    photo: "assets/img/katherine.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Katherine_Johnson_at_NASA%2C_in_1966.jpg?width=480",
    accentColor: "#e1345e"
  },
  {
    id: "margaret_hamilton",
    name: "Margaret Hamilton",
    years: "1936 – Atual",
    tag: "APOLLO 11",
    role: "Diretora de Software & Engenheira",
    achievement: "Liderou o software de voo da missão lunar e cunhou o próprio termo 'Engenharia de Software'.",
    quote: "Não havia outra escolha a não ser sermos pioneiras.",
    photo: "assets/img/margaret.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Margaret_Hamilton_1995.jpg?width=480",
    accentColor: "#fbd45c"
  },
  {
    id: "reshma_saujani",
    name: "Reshma Saujani",
    years: "1975 – Atual",
    tag: "GIRLS WHO CODE",
    role: "Líder Global & Ativista Educacional",
    achievement: "Fundadora da Girls Who Code, organização que já ensinou programação para mais de 500 mil garotas.",
    quote: "Ensine garotas a serem corajosas, não apenas perfeitas.",
    photo: "assets/img/reshma.jpg",
    fallbackPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Reshma_Saujani.jpg?width=480",
    accentColor: "#4c4e80"
  },
  {
    id: "paula_luiza",
    name: "Paula Luiza",
    years: "Brasil • Atual",
    tag: "MENTORIA AMELIAS",
    role: "Cientista da Computação & Diretora WWWiT",
    achievement: "Idealizadora do Amelias em Tech. Dedica sua vida para que garotas descubram seu poder criador no mundo digital.",
    quote: "A tecnologia e uma pequena oportunidade mudaram a minha vida. O futuro é de vocês!",
    photo: "assets/img/paula.jpg",
    fallbackPhoto: "",
    accentColor: "#e1345e"
  }
];

// --------------------------------------------------------------------------
// 2. HELPERS SEGUROS DE RETRATO (SEM LOOP INFINITO DE ONERROR!)
// --------------------------------------------------------------------------
function getInitials(name) {
  const parts = String(name || "A").trim().split(/\s+/);
  return (parts[0][0] + (parts[parts.length - 1]?.[0] || "")).toUpperCase();
}

function buildMonogramDataUri(name, accent = "#e1345e") {
  const initials = getInitials(name);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#4c4e80"/>
      <circle cx="120" cy="120" r="96" fill="${accent}" opacity="0.24"/>
      <text x="120" y="138" font-family="Montserrat, Arial, sans-serif" font-weight="900" font-size="82" fill="#fbd45c" text-anchor="middle">${initials}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/**
 * Aplica foto com cadeia segura de fallbacks (local -> Wikimedia -> monograma SVG).
 * Nunca entra em loop infinito!
 */
function applySafePortrait(imgEl, primarySrc, fallbackSrc, name, accent = "#e1345e") {
  if (!imgEl) return;
  let step = 0;

  imgEl.onerror = () => {
    if (step === 0 && fallbackSrc) {
      step = 1;
      imgEl.src = fallbackSrc;
    } else {
      imgEl.onerror = null; // Trava definitiva contra loop infinito!
      imgEl.src = buildMonogramDataUri(name, accent);
    }
  };

  imgEl.src = primarySrc || fallbackSrc || buildMonogramDataUri(name, accent);
}

// --------------------------------------------------------------------------
// 3. DISPARO DO STORY DO DIA
// --------------------------------------------------------------------------
function triggerDailyStoryDownload(btnEl) {
  const todayIndex = new Date().getDate() % heroinesDatabase.length;
  generateStoryImage(todayIndex, btnEl || null);
}

// Converte o canvas em PNG e trata o caso em que o navegador retorna null.
function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob(blob => {
        if (blob) resolve(blob);
        else reject(new Error("O navegador não conseguiu exportar o canvas."));
      }, "image/png");
    } catch (error) {
      reject(error);
    }
  });
}

// --------------------------------------------------------------------------
// 4. GERADOR HD 9:16 (1080×1920)
// --------------------------------------------------------------------------
async function generateStoryImage(heroineIndex, btnEl = null) {
  const data = heroinesDatabase[heroineIndex] || heroinesDatabase[0];

  const originalHtml = btnEl ? btnEl.innerHTML : "";
  if (btnEl) {
    btnEl.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Gerando Card HD...`;
    btnEl.disabled = true;
  }

  try {
    // Tenta primeiro com foto. Se a imagem contaminar o canvas (CORS),
    // redesenha sem imagens remotas para garantir que o arquivo possa ser exportado.
    let finalCanvas = await renderStoryCanvas(data, true);
    let blob;

    try {
      blob = await canvasToBlob(finalCanvas);
    } catch (exportErr) {
      console.warn("Exportação com foto falhou; gerando versão sem imagens remotas:", exportErr);
      finalCanvas = await renderStoryCanvas(data, false);
      try {
        blob = await canvasToBlob(finalCanvas);
      } catch (fallbackErr) {
        // Alguns navegadores bloqueiam toBlob; o PNG em dataURL é o último recurso.
        console.warn("toBlob indisponível; usando exportação por dataURL:", fallbackErr);
        blob = null;
      }
    }

    const fileName = `story-${data.id}.png`;

    // O compartilhamento é opcional: se o navegador bloquear a abertura do menu,
    // o fluxo continua para o download em vez de encerrar com erro.
    if (blob && typeof navigator !== "undefined" &&
        typeof navigator.canShare === "function" &&
        typeof navigator.share === "function") {
      try {
        const file = new File([blob], fileName, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `Amelias em Tech: ${data.name}`,
            text: `Conheça a história de ${data.name} no Amelias em Tech!`,
            files: [file]
          });
          return;
        }
      } catch (shareErr) {
        // Se a própria usuária cancelar, respeita a decisão e não baixa o arquivo.
        if (shareErr && shareErr.name === "AbortError") return;
        console.warn("Compartilhamento indisponível; tentando baixar o Story:", shareErr);
      }
    }

    // Download direto em PNG. Usa Blob quando disponível e mantém dataURL como fallback.
    let imageURL;
    try {
      imageURL = blob ? URL.createObjectURL(blob) : finalCanvas.toDataURL("image/png");
    } catch (exportErr) {
      throw new Error("O navegador bloqueou a criação do arquivo PNG.");
    }
    const link = document.createElement("a");
    link.download = fileName;
    link.href = imageURL;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (blob) setTimeout(() => URL.revokeObjectURL(imageURL), 1500);

    if (typeof showToast === 'function') {
      showToast("Card 9:16 salvo! Agora é só postar nos Stories!", "success");
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return; // Usuária cancelou o menu de compartilhar
    console.warn("Erro ao gerar Story:", err);
    if (typeof showToast === 'function') {
      showToast("Não foi possível gerar o card agora. Tente novamente!", "warn");
    }
  } finally {
    if (btnEl) {
      btnEl.innerHTML = originalHtml;
      btnEl.disabled = false;
    }
  }
}

async function renderStoryCanvas(data, allowRemoteFallback = true) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");

  // A. FUNDO NOBRE
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
  bg.addColorStop(0, "#4c4e80");
  bg.addColorStop(0.55, "#262324");
  bg.addColorStop(1, "#181617");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Brilho suave atrás do retrato
  const glow = ctx.createRadialGradient(540, 580, 40, 540, 580, 460);
  glow.addColorStop(0, "rgba(225, 52, 94, 0.28)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1100);

  // B. LOGO OFICIAL AMELIAS EM TECH
  await drawOfficialLogo(ctx, 540, 175, 138);

  ctx.textAlign = "center";
  ctx.font = "900 44px 'Montserrat', sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("AMELIAS EM TECH", 540, 315);

  ctx.font = "700 24px 'Montserrat', sans-serif";
  ctx.fillStyle = "#fbd45c";
  ctx.fillText("O FUTURO É DELAS", 540, 360);

  ctx.fillStyle = "#e1345e";
  ctx.fillRect(440, 388, 200, 6);

  // C. RETRATO CIRCULAR COM MOLDURA DOURADA
  await drawHeroinePhoto(ctx, data, 540, 610, 340, allowRemoteFallback);

  // D. TAG
  ctx.fillStyle = "#fbd45c";
  drawRoundedRect(ctx, 350, 822, 380, 54, 27, true);
  ctx.font = "800 22px 'Montserrat', sans-serif";
  ctx.fillStyle = "#262324";
  ctx.fillText(data.tag, 540, 857);

  // E. NOME (ajusta fonte automaticamente se o nome for longo)
  const nameSize = data.name.length > 15 ? 64 : 76;
  ctx.font = `900 ${nameSize}px 'Montserrat', sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(data.name, 540, 958);

  ctx.font = "700 30px 'Source Sans 3', sans-serif";
  ctx.fillStyle = "#fadaa3";
  ctx.fillText(data.years.toUpperCase(), 540, 1012);

  ctx.font = "600 32px 'Source Sans 3', sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(data.role, 540, 1062);

  // F. CAIXA DA CITAÇÃO (sem aspas duplicadas!)
  ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
  drawRoundedRect(ctx, 90, 1125, 900, 330, 32, true);

  ctx.font = "bold 96px 'Montserrat', sans-serif";
  ctx.fillStyle = "#fbd45c";
  ctx.textAlign = "left";
  ctx.fillText("“", 130, 1215);

  ctx.textAlign = "center";
  ctx.font = "italic 400 42px 'Source Sans 3', sans-serif";
  ctx.fillStyle = "#eee6db";
  wrapText(ctx, data.quote, 540, 1305, 760, 60);

  // G. GRANDE FEITO HISTÓRICO
  ctx.font = "600 28px 'Source Sans 3', sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  wrapText(ctx, data.achievement, 540, 1555, 840, 42);

  // H. RODAPÉ OFICIAL
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fillRect(140, 1690, 800, 2);

  ctx.font = "800 36px 'Montserrat', sans-serif";
  ctx.fillStyle = "#fbd45c";
  ctx.fillText("@ameliasemtech", 540, 1765);

  ctx.font = "400 28px 'Source Sans 3', sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.fillText("www.ameliasemtech.com.br", 540, 1815);

  return canvas;
}

// --------------------------------------------------------------------------
// 5. DESENHO DA LOGO OFICIAL (IMAGEM OU VETOR IDÊNTICO EM FALLBACK)
// --------------------------------------------------------------------------
function loadImagePromise(src, useCors = false) {
  return new Promise((resolve, reject) => {
    if (!src) return reject(new Error("Empty src"));
    const img = new Image();
    if (useCors) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Load error"));
    img.src = src;
  });
}

async function drawOfficialLogo(ctx, cx, cy, size) {
  const r = size / 2;
  try {
    const img = await loadImagePromise("assets/img/logo.png", false);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, cx - r, cy - r, size, size);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#fbd45c";
    ctx.stroke();
  } catch (e) {
    // Desenha a logo oficial geométrica do girassol em vetor puro
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = "#4c4e80";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#fbd45c";
    ctx.stroke();

    // 10 pétalas amarelas
    for (let i = 0; i < 10; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 10);
      ctx.fillStyle = "#fbd45c";
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.86);
      ctx.quadraticCurveTo(r * 0.2, -r * 0.62, 0, -r * 0.38);
      ctx.quadraticCurveTo(-r * 0.2, -r * 0.62, 0, -r * 0.86);
      ctx.fill();
      ctx.restore();
    }

    // Miolo quadriculado 3×3 (rosa + amarelo pastel)
    const sq = r * 0.16;
    const gap = r * 0.04;
    const offset = sq + gap;
    const gridColors = [
      ["#e1345e", "#fadaa3", "#e1345e"],
      ["#fadaa3", "#e1345e", "#fadaa3"],
      ["#e1345e", "#fadaa3", "#e1345e"]
    ];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        ctx.fillStyle = gridColors[row][col];
        drawRoundedRect(
          ctx,
          (col - 1) * offset - sq / 2,
          (row - 1) * offset - sq / 2,
          sq, sq, 3, true
        );
      }
    }
    ctx.restore();
  }
}

// --------------------------------------------------------------------------
// 6. RETRATO DA HEROÍNA (LOCAL -> WIKIMEDIA -> MONOGRAMA ELEGANTE)
// --------------------------------------------------------------------------
async function drawHeroinePhoto(ctx, data, cx, cy, diameter, allowRemoteFallback) {
  const radius = diameter / 2;
  let loadedImg = null;

  try {
    loadedImg = await loadImagePromise(data.photo, false);
  } catch (e1) {
    if (allowRemoteFallback && data.fallbackPhoto) {
      try {
        loadedImg = await loadImagePromise(data.fallbackPhoto, true);
      } catch (e2) {
        loadedImg = null;
      }
    }
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.closePath();

  if (loadedImg) {
    ctx.clip();
    // Recorte proporcional estilo object-fit: cover focado no topo
    const scale = Math.max(diameter / loadedImg.width, diameter / loadedImg.height);
    const drawW = loadedImg.width * scale;
    const drawH = loadedImg.height * scale;
    ctx.drawImage(loadedImg, cx - drawW / 2, cy - radius, drawW, drawH);
  } else {
    ctx.fillStyle = "#4c4e80";
    ctx.fill();
    ctx.fillStyle = data.accentColor || "#e1345e";
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = "900 118px 'Montserrat', sans-serif";
    ctx.fillStyle = "#fbd45c";
    ctx.textAlign = "center";
    ctx.fillText(getInitials(data.name), cx, cy + 40);
  }
  ctx.restore();

  // Moldura Dourada
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#fbd45c";
  ctx.stroke();
}

// --------------------------------------------------------------------------
// 7. UTILITÁRIOS GRÁFICOS
// --------------------------------------------------------------------------
function drawRoundedRect(ctx, x, y, width, height, radius, fill = true, stroke = false) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  const lines = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      lines.push(line);
      line = words[n] + " ";
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i].trim(), x, startY + i * lineHeight);
  }
}