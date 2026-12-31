/**
 * ==========================================================================
 * AMELIAS PLAY | MOTOR PRINCIPAL E CONTROLADOR GERAL (SPA)
 * Identidade: Amelias em Tech (por Paula Luiza)
 * Regra: Português correto e acentuado. Apenas Amelia/Amelias sem acento.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. ESTADO GLOBAL & CHAVES DE ARMAZENAMENTO
// --------------------------------------------------------------------------
const STORAGE_ACCOUNTS_KEY = "amelia_accounts_v6";
const STORAGE_SESSION_KEY = "amelia_session_v6";
const STORAGE_LEGACY_KEY = "amelia_play_v6";
const STORAGE_TUTORIAL_KEY = "amelias_play_intro_completed_v1";

const defaultUserTemplate = {
  username: "@aluna",
  email: "",
  password: "",
  avatarCustom: {
    skin: '#e4b078',
    hairStyle: 'afro',
    hairColor: '#1c1c21',
    outfit: 'hoodie',
    outfitColor: '#4c4e80',
    accessory: 'cat_headphones',
    aura: '#fadaa3'
  },
  title: "Amelia Curiosa",
  xp: 100,
  hearts: 5,
  streak: 1,
  lastDaily: null,
  tutorialCompleted: true,
  completedLevels: {},
  badges: [
    { id: "b_start", name: "Primeiro Toque", icon: "fa-seedling", desc: "Começou sua jornada no Amelias Play!" }
  ]
};

let currentUser = null;
let currentJourneyKey = 'design';
let currentActiveLevel = null;
let currentLevelMistakes = 0;
let notebookActiveFilter = 'all';
let firebaseAuth = null;
let firebaseDb = null;
let firebaseReady = false;
let isCreatingAccount = false;
let isGoogleAuthFlow = false;
let cloudSaveQueue = Promise.resolve();

function initializeAmeliasFirebase() {
  if (!window.firebase || typeof firebaseConfig === 'undefined' || !firebaseConfig) {
    console.error('Firebase SDK ou firebaseConfig não carregado.', { firebaseSdk: !!window.firebase, configGlobal: typeof firebaseConfig });
    return false;
  }
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);

  // App Check: valida as solicitações do aplicativo usando reCAPTCHA Enterprise.
  // O enforcement permanece desativado no Firebase até concluirmos os testes.
  try {
    if (!firebase.appCheck) {
      throw new Error('SDK Firebase App Check não foi carregado.');
    }
    const appCheck = firebase.appCheck();
    appCheck.activate(
      new firebase.appCheck.ReCaptchaEnterpriseProvider('6LcWg1QuAAAAAFCOHFHP6zd-BnanOuqJ1Iqk1VCs'),
      true
    );
  } catch (error) {
    console.error('Não foi possível inicializar o Firebase App Check:', error);
    // Sem enforcement, a aplicação continua inicializando para permitir diagnóstico.
  }

  firebaseAuth = firebase.auth();
  firebaseDb = firebase.firestore();
  firebaseReady = true;
  return true;
}

function userDocumentData(user) {
  const data = { ...user };
  delete data.password;
  delete data.email;
  delete data.uid;
  return data;
}

function saveCloudUser() {
  if (!firebaseReady || !firebaseAuth?.currentUser || !currentUser) return Promise.resolve();
  const uid = firebaseAuth.currentUser.uid;
  const payload = userDocumentData(currentUser);
  cloudSaveQueue = cloudSaveQueue
    .catch(() => {})
    .then(() => firebaseDb.collection('users').doc(uid).set({
      ...payload,
      uid,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }));
  cloudSaveQueue.catch(err => {
    console.error('Falha ao sincronizar progresso:', err);
    showToast('Não foi possível sincronizar agora. Confira sua conexão.', 'warn');
  });
  return cloudSaveQueue;
}

function firebaseErrorMessage(error) {
  const code = error?.code || '';
  const messages = {
    'auth/email-already-in-use': 'Esse e-mail já está cadastrado.',
    'auth/invalid-email': 'Digite um e-mail válido.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/user-not-found': 'Não encontramos uma conta com esse e-mail.',
    'auth/wrong-password': 'Senha incorreta. Confira e tente novamente.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente novamente.',
    'auth/invalid-action-code': 'Este link não é mais válido. Solicite um novo e-mail.',
    'auth/network-request-failed': 'Falha de conexão. Confira sua internet e tente novamente.',
    'auth/operation-not-allowed': 'O método de autenticação por e-mail e senha não está habilitado no Firebase.',
    'permission-denied': 'O banco ainda não está liberado pelas regras de segurança.'
  };
  return messages[code] || 'Não foi possível concluir. Tente novamente.';
}

function hasCompletedIntroTutorial() {
  return localStorage.getItem(STORAGE_TUTORIAL_KEY) === "true";
}

function cloneDefaultUser(overrides = {}) {
  return Object.assign(
    {},
    defaultUserTemplate,
    {
      avatarCustom: Object.assign({}, defaultUserTemplate.avatarCustom),
      completedLevels: {},
      badges: defaultUserTemplate.badges.map(b => Object.assign({}, b))
    },
    overrides
  );
}

function getAllAccounts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_ACCOUNTS_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveAllAccounts(accounts) {
  localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
}

function normalizeTag(raw) {
  const cleaned = String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
  if (!cleaned) return "";
  return cleaned.startsWith("@") ? cleaned : "@" + cleaned;
}

function safeEsc(str) {
  if (typeof escapeHtml === 'function') return escapeHtml(str);
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, tone = 'info') {
  const existing = document.getElementById('amelia-toast');
  if (existing) existing.remove();

  const colors = {
    info: 'bg-[#4c4e80] text-white border-[#fbd45c]',
    success: 'bg-emerald-600 text-white border-emerald-300',
    warn: 'bg-[#e1345e] text-white border-rose-200'
  };

  const toast = document.createElement('div');
  toast.id = 'amelia-toast';
  toast.className = `fixed top-16 left-1/2 -translate-x-1/2 z-[80] max-w-[90vw] px-4 py-2.5 rounded-2xl border-2 shadow-xl font-heading font-bold text-xs text-center ${colors[tone] || colors.info}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 320);
  }, 2800);
}

// --------------------------------------------------------------------------
// 2. MOTOR DE EFEITOS SONOROS NATIVOS (WEB AUDIO API)
// --------------------------------------------------------------------------
const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function removeAudioUnlockListeners() {
  window.removeEventListener('pointerdown', unlockGameAudio, true);
  window.removeEventListener('touchend', unlockGameAudio, true);
  window.removeEventListener('keydown', unlockGameAudio, true);
}

function initializeAudioContext() {
  if (!AudioCtxClass) return null;
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new AudioCtxClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().then(() => {
      if (audioCtx && audioCtx.state === 'running') {
        removeAudioUnlockListeners();
      }
    }).catch(error => {
      console.warn('Não foi possível liberar o áudio:', error);
    });
  }
  return audioCtx;
}

// Navegadores mobile exigem uma interação explícita antes de liberar o áudio.
// Mantém os eventos ativos até o navegador confirmar que o áudio está liberado.
function unlockGameAudio() {
  const context = initializeAudioContext();
  if (!context) return;

  if (context.state === 'running') {
    removeAudioUnlockListeners();
    return;
  }

  if (context.state === 'suspended') {
    context.resume().then(() => {
      if (context.state === 'running') {
        removeAudioUnlockListeners();
      }
    }).catch(error => {
      console.warn('Não foi possível liberar o áudio:', error);
    });
  }
}

window.addEventListener('pointerdown', unlockGameAudio, { capture: true });
window.addEventListener('touchend', unlockGameAudio, { capture: true });
window.addEventListener('keydown', unlockGameAudio, { capture: true });

// O Safari pode suspender o áudio quando o app vai para segundo plano.
// Ao voltar, tentamos reativá-lo; se exigir gesto, os eventos acima continuam disponíveis.
function resumeGameAudioAfterReturn() {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().then(() => {
      if (audioCtx && audioCtx.state === 'running') {
        removeAudioUnlockListeners();
      }
    }).catch(error => {
      console.warn('O áudio será retomado após uma interação:', error);
    });
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') resumeGameAudioAfterReturn();
});
window.addEventListener('pageshow', resumeGameAudioAfterReturn);
window.addEventListener('focus', resumeGameAudioAfterReturn);

function playSound(type) {
  const context = initializeAudioContext();
  if (!context) return;
  if (context.state !== 'running') return;
  const now = context.currentTime;

  if (type === 'correct') {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.09);
    osc.frequency.setValueAtTime(783.99, now + 0.18);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  } else if (type === 'wrong') {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  } else if (type === 'fanfare') {
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.22, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.11 + 0.38);
      osc.connect(gain);
      gain.connect(context.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.38);
    });
  }
}

// --------------------------------------------------------------------------
// 3. INICIALIZAÇÃO & MIGRAÇÃO SEGURA
// --------------------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  setupModalBackdropClosing();

  // A apresentação inicial acontece antes da autenticação, uma vez por navegador.
  if (!hasCompletedIntroTutorial()) openTutorial();

  // Liga os controles de senha diretamente, sem depender de onclick inline.
  document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      togglePasswordVisibility(button.dataset.passwordToggle, button);
    });
  });

  if (!initializeAmeliasFirebase()) {
    document.getElementById("auth-screen")?.classList.remove("hidden");
    showToast('Não foi possível iniciar a conexão segura.', 'warn');
    return;
  }
  firebaseAuth.onAuthStateChanged(async (authUser) => {
    currentUser = null;
    if (!authUser) {
      document.getElementById("auth-screen")?.classList.remove("hidden");
      return;
    }
    // Os fluxos de cadastro tradicional e Google são controlados pelas próprias funções.
    if (isCreatingAccount || isGoogleAuthFlow) return;
    try {
      await authUser.reload();
      if (!firebaseAuth.currentUser?.emailVerified) {
        await firebaseAuth.signOut();
        document.getElementById("auth-screen")?.classList.remove("hidden");
        showToast('Seu e-mail ainda não foi validado. Confira sua caixa de entrada ou solicite outro link.', 'warn');
        return;
      }
      const snap = await firebaseDb.collection('users').doc(authUser.uid).get();
      if (!snap.exists) {
        if (isCreatingAccount) return;
        await firebaseAuth.signOut();
        document.getElementById("auth-screen")?.classList.remove("hidden");
        return;
      }
      currentUser = hydrateUser({ ...snap.data(), email: authUser.email });
      await firebaseDb.collection('users').doc(authUser.uid).set({ lastLoginAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      enterApp();
    } catch (error) {
      console.error(error);
      showToast(firebaseErrorMessage(error), 'warn');
      document.getElementById("auth-screen")?.classList.remove("hidden");
    }
  });
});

function setupModalBackdropClosing() {
  ['game-modal', 'info-modal', 'notebook-modal', 'settings-modal', 'about-modal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        if (e.target === el) el.classList.add('hidden');
      });
    }
  });
}

function migrateLegacyAccount() {
  const legacyRaw = localStorage.getItem(STORAGE_LEGACY_KEY);
  if (!legacyRaw) return;

  try {
    const legacy = JSON.parse(legacyRaw);
    const tag = normalizeTag(legacy.username || "@aluna");
    const accounts = getAllAccounts();
    if (!accounts[tag]) {
      accounts[tag] = cloneDefaultUser(Object.assign({}, legacy, { username: tag }));
      saveAllAccounts(accounts);
    }
    if (!localStorage.getItem(STORAGE_SESSION_KEY)) {
      localStorage.setItem(STORAGE_SESSION_KEY, tag);
    }
    localStorage.removeItem(STORAGE_LEGACY_KEY);
  } catch (e) {}
}

function hydrateUser(raw) {
  const merged = cloneDefaultUser(raw);
  merged.avatarCustom = Object.assign({}, defaultUserTemplate.avatarCustom, raw.avatarCustom || {});
  merged.completedLevels = raw.completedLevels || {};
  merged.badges = Array.isArray(raw.badges) && raw.badges.length > 0
    ? raw.badges
    : defaultUserTemplate.badges.map(b => Object.assign({}, b));

  Object.keys(merged.completedLevels).forEach(k => {
    if (merged.completedLevels[k] === true) merged.completedLevels[k] = 3;
  });
  return merged;
}

function loadCurrentSession() {
  const activeTag = localStorage.getItem(STORAGE_SESSION_KEY);
  if (!activeTag) return;

  const accounts = getAllAccounts();
  if (accounts[activeTag]) {
    currentUser = hydrateUser(accounts[activeTag]);
  }
}

function saveUserData() {
  if (!currentUser) return;
  updateUserTitle();
  updateUI();
  saveCloudUser();
}

function updateUserTitle() {
  const xp = currentUser.xp || 0;
  if (xp >= 1500) currentUser.title = "Amelia Lenda Tech";
  else if (xp >= 900) currentUser.title = "Amelia Líder";
  else if (xp >= 500) currentUser.title = "Amelia Criadora";
  else if (xp >= 250) currentUser.title = "Amelia Exploradora";
  else currentUser.title = "Amelia Curiosa";
}

function enterApp() {
  document.getElementById("auth-screen").classList.add("hidden");
  updateUI();
  setupAvatarStudio();
  loadDailyHeroine();
  switchView('home');
  // A conclusão feita antes do login é sincronizada com a conta assim que ela entra.
  if (currentUser && hasCompletedIntroTutorial() && currentUser.tutorialCompleted === false) {
    currentUser.tutorialCompleted = true;
    saveCloudUser();
  } else if (currentUser?.tutorialCompleted === false && document.getElementById('tutorial-modal')?.classList.contains('hidden')) {
    // Contas antigas ainda não apresentadas recebem o tutorial após a autenticação.
    window.setTimeout(() => {
      if (currentUser?.tutorialCompleted === false) openTutorial();
    }, 350);
  }
  if (typeof confetti === 'function') {
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
  }
}

// --------------------------------------------------------------------------
// 4. AUTENTICAÇÃO (MÚLTIPLAS CONTAS + SENHA)
// --------------------------------------------------------------------------
function toggleAuth(isLogin) {
  document.getElementById("login-form").classList.toggle("hidden", !isLogin);
  document.getElementById("signup-form").classList.toggle("hidden", isLogin);

  const tabL = document.getElementById("tab-login");
  const tabS = document.getElementById("tab-signup");

  if (isLogin) {
    tabL.className = "flex-1 py-2 text-center text-[#e1345e] border-b-4 border-[#e1345e] font-bold";
    tabS.className = "flex-1 py-2 text-center text-gray-400 font-bold";
  } else {
    tabS.className = "flex-1 py-2 text-center text-[#e1345e] border-b-4 border-[#e1345e] font-bold";
    tabL.className = "flex-1 py-2 text-center text-gray-400 font-bold";
  }
}

function togglePasswordVisibility(inputId, button) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const showing = input.type === 'password';
  input.type = showing ? 'text' : 'password';
  button?.setAttribute('aria-label', showing ? 'Ocultar senha' : 'Mostrar senha');
  button?.setAttribute('aria-pressed', showing ? 'true' : 'false');
  const icon = button?.querySelector('i');
  if (icon) icon.className = showing ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}

// Mantém a função acessível aos controles HTML e a integrações externas.
window.togglePasswordVisibility = togglePasswordVisibility;

async function signInWithGoogle() {
  if (!firebaseReady) {
    showToast('A conexão com o Firebase ainda não está pronta.', 'warn');
    return;
  }
  const button = document.getElementById('google-signin-button');
  if (button) button.disabled = true;
  isGoogleAuthFlow = true;

  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await firebaseAuth.signInWithPopup(provider);
    const authUser = result.user;
    await authUser.reload();

    const profileRef = firebaseDb.collection('users').doc(authUser.uid);
    const profileSnap = await profileRef.get();

    if (profileSnap.exists) {
      currentUser = hydrateUser({ ...profileSnap.data(), email: authUser.email });
      await profileRef.set({
        lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      isGoogleAuthFlow = false;
      enterApp();
      return;
    }

    // Primeira entrada com Google: pedir o @ antes de criar o perfil.
    const modal = document.getElementById('google-profile-modal');
    const input = document.getElementById('google-signup-user');
    if (input) input.value = '';
    if (modal) modal.classList.remove('hidden');
    input?.focus();
  } catch (error) {
    isGoogleAuthFlow = false;
    console.error('Erro no login com Google:', error);
    if (error?.code === 'auth/account-exists-with-different-credential') {
      showToast('Este e-mail já tem uma conta com senha. Entre com e-mail e senha primeiro.', 'warn');
    } else if (error?.code === 'auth/popup-blocked') {
      showToast('O navegador bloqueou a janela do Google. Permita pop-ups e tente novamente.', 'warn');
    } else if (error?.code === 'auth/popup-closed-by-user') {
      showToast('A entrada com Google foi cancelada.', 'info');
    } else {
      showToast(firebaseErrorMessage(error), 'warn');
    }
    try { if (firebaseAuth.currentUser) await firebaseAuth.signOut(); } catch (_) {}
  } finally {
    if (button) button.disabled = false;
  }
}

async function completeGoogleProfile() {
  if (!firebaseReady || !firebaseAuth.currentUser) {
    isGoogleAuthFlow = false;
    document.getElementById('google-profile-modal')?.classList.add('hidden');
    showToast('Sua sessão do Google expirou. Tente entrar novamente.', 'warn');
    return;
  }

  const button = document.getElementById('google-create-profile-button');
  const tag = normalizeTag(document.getElementById('google-signup-user')?.value);
  if (!/^@[a-z0-9._]{3,24}$/.test(tag)) {
    showToast('O @ deve ter de 3 a 24 caracteres: letras, números, ponto ou underline.', 'warn');
    return;
  }

  if (button) button.disabled = true;
  try {
    const authUser = firebaseAuth.currentUser;
    const uid = authUser.uid;
    const usernameRef = firebaseDb.collection('usernames').doc(tag.slice(1));
    await firebaseDb.runTransaction(async transaction => {
      const existing = await transaction.get(usernameRef);
      if (existing.exists) throw new Error('USERNAME_TAKEN');
      transaction.set(usernameRef, {
        uid,
        username: tag,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    });

    currentUser = cloneDefaultUser({ username: tag, email: authUser.email, tutorialCompleted: hasCompletedIntroTutorial() });
    await firebaseDb.collection('users').doc(uid).set({
      ...userDocumentData(currentUser),
      uid,
      authProvider: 'google.com',
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    document.getElementById('google-profile-modal')?.classList.add('hidden');
    isGoogleAuthFlow = false;
    enterApp();
    showToast('Perfil criado! Boas-vindas ao Amelias Play!', 'success');
  } catch (error) {
    console.error('Erro ao criar perfil Google:', error);
    if (error?.message === 'USERNAME_TAKEN') {
      showToast('Esse @ já está em uso! Escolha outro.', 'warn');
    } else {
      showToast(firebaseErrorMessage(error), 'warn');
    }
  } finally {
    if (button) button.disabled = false;
  }
}

async function cancelGoogleProfile() {
  document.getElementById('google-profile-modal')?.classList.add('hidden');
  isGoogleAuthFlow = false;
  try {
    await firebaseAuth.signOut();
  } catch (error) {
    console.error('Erro ao cancelar cadastro Google:', error);
  }
}

async function sendPasswordReset() {
  if (!firebaseReady) return showToast('A conexão com o Firebase ainda não está pronta.', 'warn');
  const email = document.getElementById('login-email')?.value.trim();
  if (!email) return showToast('Digite seu e-mail no campo de login primeiro.', 'warn');
  try {
    await firebaseAuth.sendPasswordResetEmail(email);
    showToast('Se houver uma conta com esse e-mail, enviaremos as instruções para redefinir a senha.', 'success');
  } catch (error) {
    console.error('Erro ao solicitar redefinição de senha:', error);
    showToast(firebaseErrorMessage(error), 'warn');
  }
}

async function resendVerificationEmail() {
  if (!firebaseReady) return showToast('A conexão com o Firebase ainda não está pronta.', 'warn');
  const email = document.getElementById('login-email')?.value.trim();
  const password = document.getElementById('login-pass')?.value;
  if (!email || !password) return showToast('Preencha seu e-mail e senha para reenviar a validação.', 'warn');
  try {
    const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
    await credential.user.reload();
    if (credential.user.emailVerified) {
      showToast('Seu e-mail já está validado. Você pode entrar normalmente.', 'success');
      return;
    }
    await credential.user.sendEmailVerification();
    await firebaseAuth.signOut();
    showToast('Enviamos outro link de validação. Confira também o spam.', 'success');
  } catch (error) {
    console.error('Erro ao reenviar verificação:', error);
    try { await firebaseAuth.signOut(); } catch (_) {}
    showToast(firebaseErrorMessage(error), 'warn');
  }
}

async function handleAuth(e, isLogin) {
  e.preventDefault();
  if (!firebaseReady) {
    showToast('A conexão com o Firebase ainda não está pronta.', 'warn');
    return;
  }
  const submitButton = e.submitter;
  if (submitButton) submitButton.disabled = true;
  try {
    if (isLogin) {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-pass").value;
      const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
      await credential.user.reload();
      if (!credential.user.emailVerified) {
        try { await credential.user.sendEmailVerification(); }
        catch (verificationError) { console.error('Falha ao reenviar verificação:', verificationError); }
        await firebaseAuth.signOut();
        showToast('Seu e-mail ainda não foi validado. Enviamos um novo link, se possível. Confira o spam.', 'warn');
        return;
      }
      // O listener onAuthStateChanged carrega o perfil verificado.
    } else {
      const tag = normalizeTag(document.getElementById("signup-user").value);
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-pass").value;
      if (!/^@[a-z0-9._]{3,24}$/.test(tag)) {
        showToast('O @ deve ter de 3 a 24 caracteres: letras, números, ponto ou underline.', 'warn');
        return;
      }
      if (password.length < 6) {
        showToast('A senha precisa ter pelo menos 6 caracteres.', 'warn');
        return;
      }
      isCreatingAccount = true;
      const credential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
      const uid = credential.user.uid;
      const tagKey = tag.slice(1);
      const usernameRef = firebaseDb.collection('usernames').doc(tagKey);
      try {
        await firebaseDb.runTransaction(async transaction => {
          const existing = await transaction.get(usernameRef);
          if (existing.exists) throw new Error('USERNAME_TAKEN');
          transaction.set(usernameRef, { uid, username: tag, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        });
      } catch (reservationError) {
        await credential.user.delete();
        throw reservationError;
      }
      currentUser = cloneDefaultUser({ username: tag, email, tutorialCompleted: hasCompletedIntroTutorial() });
      await firebaseDb.collection('users').doc(uid).set({
        ...userDocumentData(currentUser), uid,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      // Não liberar o jogo antes da confirmação do endereço de e-mail.
      await credential.user.sendEmailVerification();
      await firebaseAuth.signOut();
      isCreatingAccount = false;
      toggleAuth(true);
      const loginEmail = document.getElementById('login-email');
      if (loginEmail) loginEmail.value = email;
      showToast('Perfil criado! Enviamos um link de validação. Confirme seu e-mail antes de entrar.', 'success');
    }
  } catch (error) {
    isCreatingAccount = false;
    console.error('Erro de autenticação:', error);
    if (error?.message === 'USERNAME_TAKEN') showToast('Esse @ já está em uso! Escolha outro.', 'warn');
    else if (error?.code === 'auth/unauthorized-continue-uri') showToast('O domínio do aplicativo não está autorizado nas configurações do Firebase Authentication.', 'warn');
    else if (error?.code === 'auth/invalid-continue-uri') showToast('O endereço de retorno da validação está inválido. Revise a configuração do Firebase.', 'warn');
    else showToast(firebaseErrorMessage(error), 'warn');
    playSound('wrong');
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}
async function logout() {
  if (confirm(`Deseja sair da conta ${currentUser?.username || ''}? Seu progresso ficará salvo!`)) {
    try { await firebaseAuth.signOut(); location.reload(); }
    catch (error) { showToast(firebaseErrorMessage(error), 'warn'); }
  }
}

// --------------------------------------------------------------------------
// 5. ATUALIZAÇÃO DA INTERFACE (UI)
// --------------------------------------------------------------------------
function updateUI() {
  if (!currentUser) return;

  document.getElementById("stat-user").textContent = currentUser.username;
  document.getElementById("stat-xp").textContent = currentUser.xp;
  document.getElementById("stat-hearts").textContent = currentUser.hearts;
  document.getElementById("stat-streak").textContent = currentUser.streak;
  document.getElementById("stat-title").textContent = currentUser.title;

  if (typeof renderAvatarSVG === 'function') {
    document.getElementById("header-avatar-slot").innerHTML = renderAvatarSVG(currentUser.avatarCustom, 40);
    const studioSlot = document.getElementById("studio-avatar-slot");
    if (studioSlot) studioSlot.innerHTML = renderAvatarSVG(currentUser.avatarCustom, 130);
  }

  const greeting = document.getElementById("home-greeting");
  if (greeting) greeting.textContent = `Oi, ${currentUser.username}!`;

  const profileUser = document.getElementById("profile-user");
  if (profileUser) profileUser.textContent = currentUser.username;
  const profileTitle = document.getElementById("profile-title");
  if (profileTitle) profileTitle.textContent = currentUser.title;
  const profileXp = document.getElementById("profile-xp");
  if (profileXp) profileXp.textContent = currentUser.xp;
  const profileLevels = document.getElementById("profile-levels");
  if (profileLevels) profileLevels.textContent = Object.keys(currentUser.completedLevels).length;

  const settingsEmail = document.getElementById("settings-email");
  if (settingsEmail) settingsEmail.textContent = currentUser.email || "aluna@ameliasemtech.com.br";

  updateJourneyProgressBars();
  renderBadges();
}

function updateJourneyProgressBars() {
  if (typeof journeysData === 'undefined') return;
  Object.keys(journeysData).forEach(key => {
    const progress = calculateJourneyProgress(key);
    const bar = document.getElementById(`progress-bar-${key}`);
    const percent = document.getElementById(`progress-percent-${key}`);

    if (bar) bar.style.width = `${progress}%`;
    if (percent) percent.textContent = `${progress}%`;
  });
}

function calculateJourneyProgress(key) {
  const j = journeysData[key];
  if (!j) return 0;
  let total = 0, done = 0;
  j.chapters.forEach(chap => {
    chap.levels.forEach(lvl => {
      total++;
      if (currentUser.completedLevels[lvl.id]) done++;
    });
  });
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

// --------------------------------------------------------------------------
// 6. MODAIS DO TOPO: SOBRE O AMELIAS, CONFIGURAÇÕES & STATUS EXPLICATIVOS
// --------------------------------------------------------------------------
function openAboutModal() {
  const modal = document.getElementById("about-modal");
  const founderImg = document.getElementById("about-founder-photo");

  // Carrega retrato da Paula com proteção contra loop infinito
  if (founderImg) {
    const paulaData = (typeof heroinesDatabase !== 'undefined' && heroinesDatabase.find(h => h.id === 'paula_luiza')) || {
      name: 'Paula Luiza',
      photo: 'assets/img/paula.jpg',
      fallbackPhoto: '',
      accentColor: '#e1345e'
    };
    if (typeof applySafePortrait === 'function') {
      applySafePortrait(founderImg, paulaData.photo, paulaData.fallbackPhoto, paulaData.name, paulaData.accentColor);
    } else {
      founderImg.onerror = () => { founderImg.onerror = null; };
    }
  }

  if (modal) modal.classList.remove("hidden");
}

function closeAboutModal() {
  document.getElementById("about-modal")?.classList.add("hidden");
}

function openSettingsModal() {
  const settingsEmail = document.getElementById("settings-email");
  if (settingsEmail && currentUser) {
    settingsEmail.textContent = currentUser.email || "aluna@ameliasemtech.com.br";
  }
  document.getElementById("settings-modal")?.classList.remove("hidden");
}

function closeSettingsModal() {
  document.getElementById("settings-modal")?.classList.add("hidden");
}

function explainStatus(type) {
  const modal = document.getElementById("info-modal");
  const body = document.getElementById("info-modal-body");

  let content = "";
  if (type === 'xp') {
    content = `
      <div class="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-500 flex items-center justify-center text-3xl mb-3">
        <i class="fa-solid fa-sun"></i>
      </div>
      <h3 class="font-heading font-black text-xl text-[#4c4e80] mb-2">Girassóis de Conhecimento (XP)</h3>
      <p class="text-xs text-gray-700 leading-relaxed mb-4">
        Os Girassóis são seus pontos de evolução! Cada fase concluída, chefe vencido e bônus diário aumenta seus girassóis para subir de nível no perfil.
      </p>`;
  } else if (type === 'hearts') {
    content = `
      <div class="w-16 h-16 mx-auto rounded-full bg-rose-100 text-[#e1345e] flex items-center justify-center text-3xl mb-3">
        <i class="fa-solid fa-heart"></i>
      </div>
      <h3 class="font-heading font-black text-xl text-[#e1345e] mb-2">Corações de Energia</h3>
      <p class="text-xs text-gray-700 leading-relaxed mb-4">
        Errar faz parte de programar! Ao errar um desafio, você perde 1 coração. Mas <strong>no Amelias você nunca fica bloqueada</strong>: abra qualquer ficha do seu Caderno de Bolso para revisar e recarregar <strong>+1 coração</strong> na hora!
      </p>`;
  } else if (type === 'streak') {
    content = `
      <div class="w-16 h-16 mx-auto rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-3xl mb-3">
        <i class="fa-solid fa-fire"></i>
      </div>
      <h3 class="font-heading font-black text-xl text-orange-500 mb-2">Chama da Sequência</h3>
      <p class="text-xs text-gray-700 leading-relaxed mb-4">
        Mostra quantos dias seguidos você abriu o Amelias Play. Complete 7 dias seguidos para conquistar a medalha <strong>Chama Eterna</strong>!
      </p>`;
  }

  body.innerHTML = `
    ${content}
    <button type="button" onclick="closeInfoModal()" class="w-full py-3 btn-3d btn-3d-roxo text-xs">
      Entendi Tudo!
    </button>`;
  modal.classList.remove("hidden");
}

function closeInfoModal() {
  document.getElementById("info-modal")?.classList.add("hidden");
}

// --------------------------------------------------------------------------
// 7. HUB INICIAL: HEROÍNA DO DIA (SEM LOOP INFINITO!) & OFENSIVA
// --------------------------------------------------------------------------
function loadDailyHeroine() {
  if (typeof heroinesDatabase === 'undefined' || heroinesDatabase.length === 0) return;
  const dayIndex = new Date().getDate() % heroinesDatabase.length;
  const h = heroinesDatabase[dayIndex];

  document.getElementById("daily-heroine-name").textContent = h.name;
  document.getElementById("daily-heroine-years").textContent = h.years;
  document.getElementById("daily-heroine-role").textContent = h.role;
  document.getElementById("daily-heroine-feat").textContent = h.achievement;
  document.getElementById("daily-heroine-quote").textContent = `“${h.quote}”`;

  const photoEl = document.getElementById("daily-heroine-photo");
  if (photoEl && typeof applySafePortrait === 'function') {
    applySafePortrait(photoEl, h.photo, h.fallbackPhoto, h.name, h.accentColor);
  }
}

function claimDailyReward() {
  const today = new Date().toDateString();
  if (currentUser.lastDaily === today) {
    showToast("Você já resgatou o bônus de hoje! Volte amanhã.", 'info');
    return;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (currentUser.lastDaily === yesterday.toDateString()) {
    currentUser.streak += 1;
  } else if (!currentUser.lastDaily) {
    currentUser.streak = Math.max(1, currentUser.streak);
  } else {
    currentUser.streak = 1;
  }

  currentUser.lastDaily = today;
  currentUser.xp += 20;

  const unlockedNow = checkStreakBadge();
  saveUserData();

  playSound(unlockedNow ? 'fanfare' : 'correct');
  if (typeof confetti === 'function') {
    confetti({ particleCount: unlockedNow ? 130 : 80, spread: 75 });
  }
  showToast(
    unlockedNow
      ? "Medalha CHAMA ETERNA desbloqueada +20 Girassóis!"
      : `Sequência: ${currentUser.streak} dia(s)! +20 Girassóis!`,
    'success'
  );
}

function checkStreakBadge() {
  if (currentUser.streak >= 7 && !currentUser.badges.some(b => b.id === 'b_streak7')) {
    currentUser.badges.push({
      id: 'b_streak7',
      name: 'Chama Eterna',
      icon: 'fa-fire',
      desc: 'Manteve a frequência por 7 dias seguidos!'
    });
    return true;
  }
  return false;
}

function openJourneyFromHome(key) {
  currentJourneyKey = key;
  switchView('trail');
  renderJourneyTrail(key);
}

// --------------------------------------------------------------------------
// 8. MAPA DAS JORNADAS EM CURVA (ESTILO DUOLINGO)
// --------------------------------------------------------------------------
function renderJourneyTrail(key) {
  currentJourneyKey = key;
  const j = journeysData[key];
  if (!j) return;

  document.querySelectorAll("[data-journey-tab]").forEach(tab => {
    const isCurrent = tab.getAttribute("data-journey-tab") === key;
    tab.className = isCurrent ? "wardrobe-tab active" : "wardrobe-tab";
  });

  const counter = document.getElementById("trail-level-counter");
  if (counter) counter.textContent = `${calculateJourneyProgress(key)}% CONCLUÍDO`;

  const container = document.getElementById("trail-container");
  container.innerHTML = `
    <div class="chapter-card mb-6 text-white overflow-hidden relative" style="background-color: ${j.color};">
      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-1">
          <i class="fa-solid ${j.icon} text-lg text-[#fbd45c]"></i>
          <h2 class="font-heading font-black text-xl">${j.title}</h2>
        </div>
        <p class="text-xs opacity-90">${j.subtitle}</p>
      </div>
    </div>
    <div class="space-y-6" id="chapters-box"></div>
  `;

  const chaptersBox = document.getElementById("chapters-box");
  let previousUnlocked = true;

  j.chapters.forEach((chap, cIdx) => {
    const card = document.createElement("div");
    card.className = "chapter-card";
    card.innerHTML = `
      <div class="flex items-center justify-between border-b pb-2 mb-4">
        <h3 class="font-heading font-black text-xs text-[#4c4e80] tracking-wider uppercase">${chap.title}</h3>
        <span class="text-[9px] font-bold text-gray-400 uppercase">5 Fases</span>
      </div>
      <div class="trail-map" id="nodes-c-${cIdx}"></div>
    `;

    chaptersBox.appendChild(card);
    const nodesContainer = card.querySelector(`#nodes-c-${cIdx}`);

    chap.levels.forEach((lvl, lIdx) => {
      const stars = currentUser.completedLevels[lvl.id] || 0;
      const isDone = stars > 0;
      const isUnlocked = previousUnlocked;

      const offsetClass = (lIdx % 4 === 1) ? 'offset-left' : (lIdx % 4 === 3) ? 'offset-right' : '';

      const nodeDiv = document.createElement("div");
      nodeDiv.className = `trail-step ${offsetClass}`;

      let nodeClass = "level-node node-locked";
      if (isDone) {
        nodeClass = lvl.isBoss ? "level-node boss-node node-boss-unlocked" : "level-node node-completed";
      } else if (isUnlocked) {
        nodeClass = lvl.isBoss ? "level-node boss-node node-boss-unlocked" : "level-node node-current";
      }

      const starsHtml = isDone ? `
        <div class="node-stars">
          <i class="fa-solid fa-star star-earned"></i>
          <i class="fa-solid fa-star ${stars >= 2 ? 'star-earned' : 'star-empty'}"></i>
          <i class="fa-solid fa-star ${stars >= 3 ? 'star-earned' : 'star-empty'}"></i>
        </div>` : '';

      const iconHtml = lvl.isBoss ? '<i class="fa-solid fa-crown"></i>' : `<span>${lvl.num}</span>`;

      nodeDiv.innerHTML = `
        <button type="button" onclick="${isUnlocked ? `openPedagogicalModal('${lvl.id}')` : ''}" class="${nodeClass}">
          ${iconHtml}
        </button>
        <span class="font-heading font-bold text-[10px] mt-1.5 text-center text-gray-700 max-w-[130px] leading-tight">
          ${lvl.title}
        </span>
        ${starsHtml}
      `;

      nodesContainer.appendChild(nodeDiv);
      previousUnlocked = isDone;
    });
  });
}

// --------------------------------------------------------------------------
// 9. FLUXO PEDAGÓGICO EM 2 ETAPAS (PÍLULA INTERATIVA ➡️ DESAFIO MÃO NA MASSA)
// --------------------------------------------------------------------------
function openPedagogicalModal(levelId) {
  let found = null;
  const j = journeysData[currentJourneyKey];
  for (const c of j.chapters) {
    for (const l of c.levels) {
      if (l.id === levelId) {
        found = l;
        break;
      }
    }
  }

  if (!found) return;
  currentActiveLevel = found;
  currentLevelMistakes = 0;

  const modal = document.getElementById("game-modal");
  const body = document.getElementById("modal-body");

  const widgetHtml = typeof getInteractivePillWidget === 'function' ? getInteractivePillWidget(found) : '';

  body.innerHTML = `
    <div class="flex justify-between items-center mb-3">
      <span class="px-3 py-1 rounded-full bg-purple-100 text-[#4c4e80] text-[10px] font-heading font-black">
        <i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i> FASE ${found.num} • PÍLULA DE SABER
      </span>
      <button type="button" onclick="closeGameModal()" class="text-gray-400 hover:text-black text-lg p-1" aria-label="Fechar">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <h3 class="font-heading font-black text-lg text-[#4c4e80] mb-2 leading-snug">${found.concept.title}</h3>
    <p class="text-xs text-gray-700 leading-relaxed mb-2">${found.concept.text}</p>

    ${widgetHtml}

    <button type="button" onclick="startMissionChallenge()" class="w-full mt-4 py-3.5 btn-3d btn-3d-rosa text-xs flex items-center justify-center gap-2">
      <span>Bora Praticar!</span>
      <i class="fa-solid fa-arrow-right"></i>
    </button>
  `;

  modal.classList.remove("hidden");

  if (typeof _syncArrayView === 'function') _syncArrayView();
}

function startMissionChallenge() {
  const found = currentActiveLevel;
  const body = document.getElementById("modal-body");

  // Renderiza o Desafio Prático (Mão na Massa OU Múltipla Escolha) via widgets.js
  const challengeHtml = typeof renderGradedChallenge === 'function'
    ? renderGradedChallenge(found)
    : '';

  body.innerHTML = `
    <div class="flex justify-between items-center mb-3">
      <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-heading font-black">
        <i class="fa-solid fa-bolt text-amber-600 mr-1"></i> DESAFIO PRÁTICO
      </span>
      <button type="button" onclick="closeGameModal()" class="text-gray-400 hover:text-black text-lg p-1" aria-label="Fechar">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <h3 class="font-heading font-black text-sm text-[#4c4e80] mb-2">${found.title}</h3>
    ${challengeHtml}
  `;

  if (typeof _syncChallengeArrayView === 'function') _syncChallengeArrayView();
}

// Callback unificado para TODOS os desafios interativos avaliados
function handleInteractiveChallengeResult(isCorrect) {
  if (isCorrect) {
    playSound(currentActiveLevel.isBoss ? 'fanfare' : 'correct');
    if (typeof confetti === 'function') {
      confetti({ particleCount: currentActiveLevel.isBoss ? 120 : 75, spread: 65, origin: { y: 0.6 } });
    }

    const earnedStars = currentLevelMistakes === 0 ? 3 : currentLevelMistakes === 1 ? 2 : 1;
    const prevStars = currentUser.completedLevels[currentActiveLevel.id] || 0;
    const isFirstTime = prevStars === 0;

    if (isFirstTime) {
      currentUser.xp += currentActiveLevel.isBoss ? 50 : 25;
    }
    currentUser.completedLevels[currentActiveLevel.id] = Math.max(prevStars, earnedStars);

    const newBadges = checkMilestoneBadges();
    saveUserData();

    setTimeout(() => {
      showVictoryModal(earnedStars, isFirstTime, newBadges);
    }, 450);
  } else {
    currentLevelMistakes++;
    playSound('wrong');
    currentUser.hearts = Math.max(0, currentUser.hearts - 1);
    saveUserData();

    if (currentUser.hearts === 0) {
      currentUser.hearts = 3;
      saveUserData();
      showToast("No Amelias ninguém desiste! +3 corações de presente!", 'info');
    } else {
      showToast("Quase lá! Ajuste sua solução e tente de novo!", 'warn');
    }
  }
}

// Handler para desafios conceituais de múltipla escolha
function evaluateAnswer(buttonElem, isCorrect) {
  const allButtons = document.querySelectorAll(".option-card");
  allButtons.forEach(b => b.disabled = true);

  if (isCorrect) {
    buttonElem.classList.add("is-correct");
    handleInteractiveChallengeResult(true);
  } else {
    buttonElem.classList.add("is-wrong");
    handleInteractiveChallengeResult(false);
    setTimeout(() => {
      allButtons.forEach(b => b.disabled = false);
      buttonElem.classList.remove("is-wrong");
    }, 450);
  }
}

function showVictoryModal(stars, isFirstTime, newBadges = []) {
  const body = document.getElementById("modal-body");
  const isBoss = currentActiveLevel.isBoss;
  const xpGain = isFirstTime ? (isBoss ? 50 : 25) : 0;

  const starsHtml = `
    <div class="node-stars justify-center text-xl mb-3">
      <i class="fa-solid fa-star star-earned"></i>
      <i class="fa-solid fa-star ${stars >= 2 ? 'star-earned' : 'star-empty'}"></i>
      <i class="fa-solid fa-star ${stars >= 3 ? 'star-earned' : 'star-empty'}"></i>
    </div>`;

  const badgesHtml = newBadges.length > 0 ? newBadges.map(b => `
    <div class="p-3 bg-amber-50 rounded-2xl border-2 border-[#fbd45c] text-center mb-3">
      <i class="fa-solid ${b.icon} text-2xl text-[#4c4e80] mb-1"></i>
      <p class="font-heading font-black text-[10px] text-[#4c4e80] uppercase">Nova Medalha Desbloqueada!</p>
      <p class="text-xs font-bold text-[#e1345e]">${b.name}</p>
    </div>`).join('') : '';

  body.innerHTML = `
    <div class="text-center py-2">
      <div class="w-16 h-16 mx-auto rounded-full ${isBoss ? 'bg-amber-100 text-amber-500' : 'bg-rose-100 text-[#e1345e]'} flex items-center justify-center text-3xl mb-3">
        <i class="fa-solid ${isBoss ? 'fa-crown' : 'fa-sun'}"></i>
      </div>
      <h3 class="font-heading font-black text-xl text-[#4c4e80] mb-1">
        ${isBoss ? 'VITÓRIA HISTÓRICA!' : 'MANDOU SUPER BEM!'}
      </h3>
      ${starsHtml}
      <p class="text-xs text-gray-600 px-2 mb-3 leading-relaxed">${currentActiveLevel.challenge.explanation}</p>
      ${xpGain > 0 ? `<p class="text-xs font-heading font-black text-amber-600 mb-3">+${xpGain} Girassóis (XP)</p>` : ''}
      ${badgesHtml}

      <div class="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-left text-xs mb-5">
        <span class="font-heading font-bold text-[10px] text-amber-800 uppercase block mb-0.5">
          <i class="fa-solid fa-book-bookmark mr-1"></i> Ficha liberada no Caderno de Bolso:
        </span>
        <p class="font-bold text-[#4c4e80]">${currentActiveLevel.concept.notebookEntry.title}</p>
      </div>

      <button type="button" onclick="closeGameModal(); renderJourneyTrail('${currentJourneyKey}');" class="w-full py-3.5 btn-3d btn-3d-rosa text-xs">
        Continuar Jornada <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>`;
}

function closeGameModal() {
  document.getElementById("game-modal")?.classList.add("hidden");
}

// --------------------------------------------------------------------------
// 10. CONQUISTAS / BADGES (A CADA 5 FASES + POR JORNADA + OFENSIVA)
// --------------------------------------------------------------------------
const ALL_BADGES = [
  { id: 'b_start',   name: 'Primeiro Toque',   icon: 'fa-seedling',        desc: 'Começou a jornada' },
  { id: 'b_cap1',    name: '1º Capítulo',      icon: 'fa-star',            desc: 'Completou 5 fases' },
  { id: 'b_cap2',    name: 'Mente Curiosa',    icon: 'fa-brain',           desc: 'Completou 10 fases' },
  { id: 'b_cap3',    name: 'Em Ritmo Forte',   icon: 'fa-bolt',            desc: 'Completou 15 fases' },
  { id: 'b_cap4',    name: 'Rumo ao Topo',     icon: 'fa-rocket',          desc: 'Completou 20 fases' },
  { id: 'b_cap50',   name: 'Metade do Mapa',   icon: 'fa-compass',         desc: 'Completou 50 fases' },
  { id: 'b_cap100',  name: 'Lenda Amelias',    icon: 'fa-trophy',          desc: 'Completou 100 fases' },
  { id: 'b_streak7', name: 'Chama Eterna',     icon: 'fa-fire',            desc: 'Sequência de 7 dias' },
  { id: 'b_design',  name: 'Arquiteta UI/UX',  icon: 'fa-palette',         desc: 'Zerou Design (20/20)' },
  { id: 'b_ia',      name: 'Estrategista IA',  icon: 'fa-robot',           desc: 'Zerou IA (20/20)' },
  { id: 'b_dados',   name: 'Cientista Dados',  icon: 'fa-chart-pie',       desc: 'Zerou Dados (20/20)' },
  { id: 'b_seg',     name: 'Guardiã Digital',  icon: 'fa-shield-halved',   desc: 'Zerou Segurança (20/20)' },
  { id: 'b_prog',    name: 'Mestra do Código', icon: 'fa-terminal',        desc: 'Zerou Código (20/20)' }
];

function checkMilestoneBadges() {
  const earnedNow = [];
  const completedCount = Object.keys(currentUser.completedLevels).length;

  const unlockIfMissing = (badgeId) => {
    const def = ALL_BADGES.find(b => b.id === badgeId);
    if (def && !currentUser.badges.some(b => b.id === badgeId)) {
      currentUser.badges.push(Object.assign({}, def));
      earnedNow.push(def);
    }
  };

  if (completedCount >= 5) unlockIfMissing('b_cap1');
  if (completedCount >= 10) unlockIfMissing('b_cap2');
  if (completedCount >= 15) unlockIfMissing('b_cap3');
  if (completedCount >= 20) unlockIfMissing('b_cap4');
  if (completedCount >= 50) unlockIfMissing('b_cap50');
  if (completedCount >= 100) unlockIfMissing('b_cap100');

  const journeyBadgeMap = {
    design: 'b_design',
    ia: 'b_ia',
    dados: 'b_dados',
    seguranca: 'b_seg',
    programacao: 'b_prog'
  };
  Object.keys(journeyBadgeMap).forEach(jKey => {
    if (calculateJourneyProgress(jKey) === 100) {
      unlockIfMissing(journeyBadgeMap[jKey]);
    }
  });

  if (earnedNow.length > 0) {
    playSound('fanfare');
    if (typeof confetti === 'function') {
      confetti({ particleCount: 130, spread: 85 });
    }
  }
  return earnedNow;
}

function renderBadges() {
  const grid = document.getElementById("badges-grid");
  const countEl = document.getElementById("badges-unlocked-count");
  if (!grid) return;

  if (countEl) {
    countEl.textContent = `${currentUser.badges.length} / ${ALL_BADGES.length}`;
  }

  grid.innerHTML = ALL_BADGES.map(b => {
    const isUnlocked = currentUser.badges.some(userB => userB.id === b.id);
    return `
      <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="badge-icon-wrap">
          <i class="fa-solid ${b.icon}"></i>
        </div>
        <h5 class="font-heading font-black text-[11px] text-[#4c4e80]">${b.name}</h5>
        <p class="text-[9px] text-gray-500 mt-0.5">${b.desc}</p>
      </div>
    `;
  }).join('');
}

// --------------------------------------------------------------------------
// 11. CADERNO DE BOLSO (CLICÁVEL COM ILUSTRAÇÕES ESTÁTICAS + RECARGA DE CORAÇÃO)
// --------------------------------------------------------------------------
function filterNotebook(filterKey) {
  notebookActiveFilter = filterKey;
  document.querySelectorAll("[data-nb-filter]").forEach(btn => {
    btn.className = (btn.getAttribute("data-nb-filter") === filterKey) ? "wardrobe-tab active" : "wardrobe-tab";
  });
  renderNotebook();
}

function renderNotebook() {
  const container = document.getElementById("notebook-entries");
  if (!container || typeof journeysData === 'undefined') return;

  container.innerHTML = "";
  let totalRendered = 0;

  Object.keys(journeysData).forEach(jKey => {
    if (notebookActiveFilter !== 'all' && notebookActiveFilter !== jKey) return;
    const j = journeysData[jKey];

    j.chapters.forEach(chap => {
      chap.levels.forEach(lvl => {
        if (currentUser.completedLevels[lvl.id]) {
          totalRendered++;
          const card = document.createElement("div");
          card.className = "notebook-card";
          card.style.borderLeftColor = j.color || '#4c4e80';
          card.onclick = () => openNotebookDetailModal(j.title, lvl);

          card.innerHTML = `
            <div class="flex justify-between items-start">
              <div>
                <span class="text-[9px] font-heading font-black uppercase tracking-wider" style="color:${j.color || '#4c4e80'}">
                  ${j.title} • FASE ${lvl.num}
                </span>
                <h4 class="font-heading font-black text-sm text-[#4c4e80] mt-0.5">
                  ${lvl.concept.notebookEntry.title}
                </h4>
                <p class="text-xs text-gray-600 mt-1 line-clamp-2">
                  ${lvl.concept.notebookEntry.summary}
                </p>
              </div>
              <i class="fa-solid fa-arrow-up-right-from-square text-gray-300 text-xs ml-3 mt-1"></i>
            </div>
            <span class="text-[10px] font-bold mt-2 inline-flex items-center gap-1" style="color:${j.color || '#4c4e80'}">
              <i class="fa-solid fa-book-open"></i> Toque para ver o diagrama completo
            </span>
          `;
          container.appendChild(card);
        }
      });
    });
  });

  if (totalRendered === 0) {
    container.innerHTML = `
      <div class="text-center py-12 text-gray-400">
        <i class="fa-solid fa-lock text-3xl mb-2 text-gray-300"></i>
        <p class="text-xs font-semibold">Nenhuma ficha desbloqueada aqui ainda.</p>
        <p class="text-[10px] text-gray-400 mt-1">Complete as fases para guardar os resumos ilustrados no seu caderno!</p>
      </div>`;
  }
}

function openNotebookDetailModal(journeyTitle, lvl) {
  const modal = document.getElementById("notebook-modal");
  const body = document.getElementById("notebook-modal-body");

  let restoredHeart = false;
  if (currentUser.hearts < 5) {
    currentUser.hearts += 1;
    restoredHeart = true;
    saveUserData();
    playSound('correct');
  }

  // Diagrama estático correspondente à pílula da fase!
  const staticVisual = typeof renderStaticConceptVisual === 'function'
    ? renderStaticConceptVisual(lvl)
    : '';

  body.innerHTML = `
    <div class="flex justify-between items-center mb-3">
      <span class="px-3 py-1 rounded-full bg-rose-100 text-[#e1345e] text-[10px] font-heading font-black">
        ${journeyTitle.toUpperCase()} • FASE ${lvl.num}
      </span>
      <button type="button" onclick="closeNotebookModal()" class="text-gray-400 hover:text-black text-lg p-1" aria-label="Fechar resumo">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <h3 class="font-heading font-black text-lg text-[#4c4e80] mb-3 leading-snug">
      ${lvl.concept.notebookEntry.title}
    </h3>

    ${restoredHeart ? `
      <div class="mb-3 p-2 rounded-xl bg-rose-50 border border-rose-200 text-[11px] font-bold text-[#e1345e] text-center">
        <i class="fa-solid fa-heart mr-1"></i> Revisão premiada! +1 coração recarregado!
      </div>` : ''}

    ${staticVisual}

    <div class="p-3.5 bg-gray-50 rounded-2xl border text-xs text-gray-700 leading-relaxed mb-3 text-left">
      ${lvl.concept.notebookEntry.summary}
    </div>

    <div class="bg-purple-50 p-3.5 rounded-2xl text-left border border-purple-200 mb-5">
      <p class="text-[10px] font-heading font-bold text-[#4c4e80] uppercase mb-1">
        Explicação da Aula:
      </p>
      <p class="text-xs text-gray-700 leading-relaxed">
        ${lvl.concept.text}
      </p>
    </div>

    <button type="button" onclick="closeNotebookModal()" class="w-full py-3 btn-3d btn-3d-roxo text-xs">
      Entendido!
    </button>
  `;
  modal.classList.remove("hidden");
}

function closeNotebookModal() {
  document.getElementById("notebook-modal")?.classList.add("hidden");
}

// --------------------------------------------------------------------------
// 12. ESTÚDIO DE PERSONALIZAÇÃO DO AVATAR 2D (7 CONTROLES + RÓTULOS VISÍVEIS)
// --------------------------------------------------------------------------
function setupAvatarStudio() {
  if (typeof avatarPalette === 'undefined' || typeof avatarAssets === 'undefined') return;

  // 1. Tom de Pele
  const skinBox = document.getElementById("skin-picker");
  if (skinBox) {
    skinBox.innerHTML = avatarPalette.skins.map(s => `
      <button type="button" onclick="updateAvatarPart('skin', '${s.id}')"
              class="swatch-item ${currentUser.avatarCustom.skin.toLowerCase() === s.id.toLowerCase() ? 'active' : ''}">
        <span class="swatch-btn" style="background-color: ${s.id};"></span>
        <span>${safeEsc(s.name)}</span>
      </button>
    `).join('');
  }

  // 2. Estilo de Cabelo
  const hairBox = document.getElementById("hair-picker");
  if (hairBox) {
    hairBox.innerHTML = avatarAssets.hairStyles.map(h => `
      <button type="button" onclick="updateAvatarPart('hairStyle', '${h.id}')"
              class="wardrobe-item-btn ${currentUser.avatarCustom.hairStyle === h.id ? 'active' : ''}">
        <i class="fa-solid ${h.icon}"></i>
        <span>${safeEsc(h.name)}</span>
      </button>
    `).join('');
  }

  // 3. Cor do Cabelo (com rótulos claros: Preto, Castanho, Mel, Loiro, Ruivo, Rosa, Roxo, Azul)
  const hairColorBox = document.getElementById("hair-color-picker");
  if (hairColorBox) {
    hairColorBox.innerHTML = avatarPalette.hairColors.map(c => `
      <button type="button" onclick="updateAvatarPart('hairColor', '${c.id}')"
              class="swatch-item ${currentUser.avatarCustom.hairColor.toLowerCase() === c.id.toLowerCase() ? 'active' : ''}">
        <span class="swatch-btn" style="background-color: ${c.id};"></span>
        <span>${safeEsc(c.name)}</span>
      </button>
    `).join('');
  }

  // 4. Roupas
  const outfitBox = document.getElementById("outfit-picker");
  if (outfitBox) {
    outfitBox.innerHTML = avatarAssets.outfits.map(o => `
      <button type="button" onclick="updateAvatarPart('outfit', '${o.id}')"
              class="wardrobe-item-btn ${currentUser.avatarCustom.outfit === o.id ? 'active' : ''}">
        <i class="fa-solid ${o.icon}"></i>
        <span>${safeEsc(o.name)}</span>
      </button>
    `).join('');
  }

  // 5. Cor da Roupa
  const outfitColorBox = document.getElementById("outfit-color-picker");
  if (outfitColorBox) {
    outfitColorBox.innerHTML = avatarPalette.outfitColors.map(c => `
      <button type="button" onclick="updateAvatarPart('outfitColor', '${c.id}')"
              class="swatch-item ${currentUser.avatarCustom.outfitColor.toLowerCase() === c.id.toLowerCase() ? 'active' : ''}">
        <span class="swatch-btn" style="background-color: ${c.id};"></span>
        <span>${safeEsc(c.name)}</span>
      </button>
    `).join('');
  }

  // 6. Acessórios Tech
  const accBox = document.getElementById("acc-picker");
  if (accBox) {
    accBox.innerHTML = avatarAssets.accessories.map(a => `
      <button type="button" onclick="updateAvatarPart('accessory', '${a.id}')"
              class="wardrobe-item-btn ${currentUser.avatarCustom.accessory === a.id ? 'active' : ''}">
        <i class="fa-solid ${a.icon}"></i>
        <span>${safeEsc(a.name)}</span>
      </button>
    `).join('');
  }

  // 7. Cor do Fundo (Aura)
  const auraBox = document.getElementById("aura-picker");
  if (auraBox) {
    auraBox.innerHTML = avatarPalette.auras.map(a => `
      <button type="button" onclick="updateAvatarPart('aura', '${a.id}')"
              class="swatch-item ${currentUser.avatarCustom.aura.toLowerCase() === a.id.toLowerCase() ? 'active' : ''}">
        <span class="swatch-btn" style="background-color: ${a.id};"></span>
        <span>${safeEsc(a.name)}</span>
      </button>
    `).join('');
  }
}

function updateAvatarPart(key, val) {
  currentUser.avatarCustom[key] = val;
  saveUserData();
  setupAvatarStudio();
}

async function saveProfileSettings() {
  if (!currentUser || !firebaseAuth?.currentUser) return;
  const rawName = document.getElementById("edit-username").value;
  const newPass = document.getElementById("edit-password").value;
  const newTag = rawName.trim() ? normalizeTag(rawName) : currentUser.username;
  const oldTag = currentUser.username;
  try {
    if (rawName.trim() && newTag !== oldTag) {
      if (!/^@[a-z0-9._]{3,24}$/.test(newTag)) {
        showToast('O @ deve ter de 3 a 24 caracteres: letras, números, ponto ou underline.', 'warn');
        return;
      }
      const uid = firebaseAuth.currentUser.uid;
      const newRef = firebaseDb.collection('usernames').doc(newTag.slice(1));
      const oldRef = firebaseDb.collection('usernames').doc(oldTag.slice(1));
      await firebaseDb.runTransaction(async transaction => {
        const newSnap = await transaction.get(newRef);
        if (newSnap.exists) throw new Error('USERNAME_TAKEN');
        transaction.set(newRef, { uid, username: newTag, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        transaction.delete(oldRef);
      });
      currentUser.username = newTag;
    }
    if (newPass) {
      if (newPass.length < 6) {
        showToast('A nova senha precisa ter pelo menos 6 caracteres.', 'warn');
        return;
      }
      await firebaseAuth.currentUser.updatePassword(newPass);
    }
    await saveCloudUser();
    playSound('correct');
    showToast('Perfil atualizado com sucesso!', 'success');
    document.getElementById("edit-username").value = "";
    document.getElementById("edit-password").value = "";
    closeSettingsModal();
  } catch (error) {
    console.error(error);
    if (error?.message === 'USERNAME_TAKEN') showToast('Esse @ já existe! Escolha outro nome.', 'warn');
    else if (error?.code === 'auth/requires-recent-login') showToast('Entre novamente para alterar sua senha.', 'warn');
    else showToast(firebaseErrorMessage(error), 'warn');
  }
}
// --------------------------------------------------------------------------
// 13. TUTORIAL DE BOAS-VINDAS / COMO JOGAR
// --------------------------------------------------------------------------
const tutorialSlides = [
  {
    eyebrow: 'BEM-VINDA AO SEU CANTINHO TECH',
    title: 'Sua aventura começa aqui!',
    description: 'No Amelias Play, você aprende tecnologia explorando, criando e experimentando no seu ritmo.',
    icon: 'fa-sun',
    visual: 'welcome',
    label: 'BORA EXPLORAR?'
  },
  {
    eyebrow: 'CINCO MUNDOS PARA DESCOBRIR',
    title: 'Escolha por onde começar',
    description: 'Explore Design, Inteligência Artificial, Dados, Segurança e Programação. Cada mundo tem desafios e descobertas diferentes.',
    icon: 'fa-earth-americas',
    visual: 'worlds',
    label: '5 MUNDOS • 100 FASES'
  },
  {
    eyebrow: 'APRENDA NA PRÁTICA',
    title: 'Uma fase de cada vez',
    description: 'Cada mundo tem 20 fases com explicações, atividades e desafios interativos. Avance no seu ritmo e experimente as atividades.',
    icon: 'fa-gamepad',
    visual: 'practice',
    label: 'APRENDER • TESTAR • CRIAR'
  },
  {
    eyebrow: 'CADA CONQUISTA CONTA',
    title: 'Colecione Girassóis e acompanhe seu progresso',
    description: 'Ao participar das atividades, você pode ganhar Girassóis, conquistar medalhas e acompanhar seu avanço pelas jornadas.',
    icon: 'fa-trophy',
    visual: 'progress',
    label: 'SEU ESFORÇO EM MOVIMENTO'
  },
  {
    eyebrow: 'LEVE O AMELIAS PLAY COM VOCÊ',
    title: 'Adicione à tela inicial',
    description: 'No iPhone: abra este app no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”. No Android: no Chrome, abra o menu ⋮ e toque em “Instalar app” ou “Adicionar à tela inicial”.',
    icon: 'fa-mobile-screen-button',
    visual: 'install',
    label: 'UM TOQUE PARA VOLTAR'
  },
  {
    eyebrow: 'PRONTA PARA COMEÇAR?',
    title: 'O próximo passo é seu!',
    description: 'Volte a este guia sempre que quiser pelo ícone “Como jogar?” no topo do app. Divirta-se explorando e criando!',
    icon: 'fa-rocket',
    visual: 'ready',
    label: 'VAMOS NESSA!'
  }
];

let currentTutorialSlide = 0;

function renderTutorialSlide() {
  const slide = tutorialSlides[currentTutorialSlide];
  if (!slide) return;

  const content = document.getElementById('tutorial-slide-content');
  const counter = document.getElementById('tutorial-counter');
  const progress = document.getElementById('tutorial-progress-fill');
  const dots = document.querySelectorAll('#tutorial-dots .tutorial-dot');
  const backButton = document.getElementById('tutorial-back-button');
  const nextButton = document.getElementById('tutorial-next-button');
  const skipButton = document.getElementById('tutorial-skip-button');

  if (content) {
    content.innerHTML = `
      <div class="tutorial-illustration tutorial-illustration-${slide.visual}">
        ${slide.visual === 'welcome'
          ? '<div class="tutorial-sun"><img src="assets/img/logo3.png" alt="Logo Amelias em Tech" class="tutorial-welcome-logo" onerror="this.style.display=\'none\'"></div>'
          : `<div class="tutorial-art-icon"><i class="fa-solid ${slide.icon}"></i></div>`}
        <span class="tutorial-art-label">${slide.label}</span>
        ${slide.visual === 'worlds' ? `
          <div class="tutorial-world-icons" aria-hidden="true">
            <span><i class="fa-solid fa-palette"></i></span>
            <span><i class="fa-solid fa-wand-magic-sparkles"></i></span>
            <span><i class="fa-solid fa-chart-column"></i></span>
            <span><i class="fa-solid fa-shield-halved"></i></span>
            <span><i class="fa-solid fa-code"></i></span>
          </div>` : ''}
        ${slide.visual === 'progress' ? `
          <div class="tutorial-mini-progress"><span></span></div>
          <div class="tutorial-mini-badges"><i class="fa-solid fa-sun"></i><i class="fa-solid fa-medal"></i><i class="fa-solid fa-star"></i></div>` : ''}
        ${slide.visual === 'install' ? `
          <div class="tutorial-phone-hint"><i class="fa-solid fa-arrow-up-from-bracket"></i><i class="fa-solid fa-ellipsis-vertical"></i></div>` : ''}
      </div>
      <p class="tutorial-eyebrow">${slide.eyebrow}</p>
      <h2 id="tutorial-title" class="tutorial-title">${slide.title}</h2>
      <p id="tutorial-description" class="tutorial-description">${slide.description}</p>
    `;
  }

  if (counter) counter.textContent = `${currentTutorialSlide + 1} de ${tutorialSlides.length}`;
  if (progress) progress.style.width = `${((currentTutorialSlide + 1) / tutorialSlides.length) * 100}%`;
  dots.forEach((dot, index) => dot.classList.toggle('active', index === currentTutorialSlide));
  if (backButton) backButton.disabled = currentTutorialSlide === 0;
  if (nextButton) {
    nextButton.innerHTML = currentTutorialSlide === tutorialSlides.length - 1
      ? 'Começar a explorar <i class="fa-solid fa-sparkles"></i>'
      : 'Continuar <i class="fa-solid fa-arrow-right"></i>';
  }
  if (skipButton) skipButton.classList.toggle('hidden', currentTutorialSlide === tutorialSlides.length - 1);
}

function openTutorial() {
  currentTutorialSlide = 0;
  renderTutorialSlide();
  document.getElementById('tutorial-modal')?.classList.remove('hidden');
}

function previousTutorialSlide() {
  if (currentTutorialSlide <= 0) return;
  currentTutorialSlide -= 1;
  renderTutorialSlide();
}

function nextTutorialSlide() {
  if (currentTutorialSlide >= tutorialSlides.length - 1) {
    finishTutorial();
    return;
  }
  currentTutorialSlide += 1;
  renderTutorialSlide();
}

function skipTutorial() {
  finishTutorial();
}

function finishTutorial() {
  document.getElementById('tutorial-modal')?.classList.add('hidden');
  // Pular ou concluir registra a apresentação neste navegador, inclusive antes do login.
  localStorage.setItem(STORAGE_TUTORIAL_KEY, 'true');
  if (currentUser && currentUser.tutorialCompleted !== true) {
    currentUser.tutorialCompleted = true;
    saveCloudUser();
  }
}

window.openTutorial = openTutorial;
window.previousTutorialSlide = previousTutorialSlide;
window.nextTutorialSlide = nextTutorialSlide;
window.skipTutorial = skipTutorial;

// --------------------------------------------------------------------------
// 14. ROTEADOR DE TELAS DA SPA (4 ABAS)
// --------------------------------------------------------------------------
function switchView(viewName) {
  const topBar = document.getElementById("app-top-bar");
  if (topBar) topBar.classList.toggle("home-header", viewName === "home");

  document.querySelectorAll(".app-view").forEach(v => v.classList.add("hidden"));
  document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.remove("active"));

  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.remove("hidden");

  const activeTab = document.querySelector(`[data-nav-btn="${viewName}"]`);
  if (activeTab) activeTab.classList.add("active");

  if (viewName === 'trail') {
    renderJourneyTrail(currentJourneyKey || 'design');
  }
  if (viewName === 'notebook') renderNotebook();
  if (viewName === 'profile') {
    setupAvatarStudio();
    renderBadges();
  }
}
// Ações de autenticação Google utilizadas pela interface.
window.signInWithGoogle = signInWithGoogle;
window.completeGoogleProfile = completeGoogleProfile;
window.cancelGoogleProfile = cancelGoogleProfile;
