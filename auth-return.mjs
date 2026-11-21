const API = 'https://hqqeajhyjpfpmzvyhybp.supabase.co/auth/v1';
// Publishable key only. No administrative or SMTP credentials belong here.
const PUBLIC_KEY = 'sb_publishable_4xPx0bEW84DQWbl7HbjDLw_NEVbs0Lq';
const WEB_RETURN = 'https://slindermann90.github.io/citycards-site/email-confirmado.html';
const APP_RETURN = 'com.samuellindermann.citycards://login-callback/';
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.samuellindermann.citycards';

const keys = ['readyTitle', 'readyHelp', 'checkingTitle', 'checkingHelp', 'resetTitle', 'resetHelp', 'handoffTitle', 'handoffHelp', 'confirmedTitle', 'confirmedHelp', 'successTitle', 'successHelp', 'invalidTitle', 'invalidHelp', 'expiredTitle', 'expiredHelp', 'networkTitle', 'networkHelp', 'password', 'confirm', 'hint', 'show', 'save', 'saving', 'open', 'copy', 'copied', 'copyFailed', 'retry', 'mismatch', 'weak', 'same', 'rate', 'saveFailed', 'account'];
const translations = {
  pt: ['Vamos concluir seu acesso', 'Abra o link mais recente recebido por e-mail. Se ele expirou, volte ao City Cards e solicite outro.', 'Verificando seu link', 'Só um instante. Estamos verificando o acesso à sua conta.', 'Escolha sua nova senha', 'Você pode redefinir sua senha aqui no navegador. Depois, volte ao City Cards para entrar.', 'Continue no City Cards', 'Toque no botão abaixo para concluir sua confirmação ou escolher uma nova senha no app. Use o aparelho em que solicitou este link.', 'E-mail confirmado', 'A confirmação foi verificada. Volte ao City Cards e entre com seu e-mail e senha.', 'Senha alterada com sucesso', 'Agora volte ao City Cards e entre usando sua nova senha.', 'Este link não pode ser usado', 'Abra o link completo do e-mail ou solicite outro no City Cards. Não é possível redefinir a senha sem um link válido.', 'O link expirou ou já foi utilizado', 'Volte ao City Cards, toque em “Esqueci minha senha” e solicite um novo e-mail. Use o link mais recente.', 'Não conseguimos verificar o link agora', 'Confira sua conexão e tente novamente. Você também pode solicitar um novo e-mail pelo City Cards.', 'Nova senha', 'Repita a nova senha', 'Use pelo menos 6 caracteres.', 'Mostrar senhas', 'Salvar nova senha', 'Salvando…', 'Abrir City Cards', 'Copiar link para usar no app', 'Link copiado. Volte ao app e toque em “Usar link recebido”.', 'Copie o endereço abaixo, volte ao app e toque em “Usar link recebido”.', 'Tentar novamente', 'As senhas não são iguais.', 'Escolha uma senha mais forte, com letras, números e símbolos.', 'Escolha uma senha diferente da anterior.', 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.', 'Não foi possível salvar a senha agora. Tente novamente.', 'Conta'],
  en: ['Let’s complete your access', 'Open the latest link from your email. If it expired, request another in City Cards.', 'Checking your link', 'Please wait while we verify access to your account.', 'Choose your new password', 'Reset your password here in the browser, then return to City Cards to sign in.', 'Continue in City Cards', 'Tap below to complete confirmation or choose a new password in the app. Use the device where you requested this link.', 'Email confirmed', 'Confirmation verified. Return to City Cards and sign in with your email and password.', 'Password changed successfully', 'Return to City Cards and sign in with your new password.', 'This link cannot be used', 'Open the complete email link or request another in City Cards. A valid link is required to reset your password.', 'Link expired or already used', 'Return to City Cards, tap “Forgot password” and request a new email. Use the latest link.', 'We couldn’t verify the link', 'Check your connection and try again, or request a new email in City Cards.', 'New password', 'Repeat new password', 'Use at least 6 characters.', 'Show passwords', 'Save new password', 'Saving…', 'Open City Cards', 'Copy link to use in the app', 'Link copied. Return to the app and tap “Use email link”.', 'Copy the address below, return to the app and tap “Use email link”.', 'Try again', 'The passwords don’t match.', 'Choose a stronger password with letters, numbers and symbols.', 'Choose a password different from the previous one.', 'Too many attempts. Wait a few minutes and try again.', 'We couldn’t save the password. Please try again.', 'Account'],
  es: ['Completa tu acceso', 'Abre el enlace más reciente del correo. Si caducó, solicita otro en City Cards.', 'Verificando tu enlace', 'Espera mientras verificamos el acceso a tu cuenta.', 'Elige tu nueva contraseña', 'Restablece tu contraseña aquí en el navegador y vuelve a City Cards para entrar.', 'Continúa en City Cards', 'Toca abajo para completar la confirmación o elegir una nueva contraseña en la app. Usa el dispositivo donde solicitaste el enlace.', 'Correo confirmado', 'Confirmación verificada. Vuelve a City Cards y entra con tu correo y contraseña.', 'Contraseña cambiada', 'Vuelve a City Cards y entra con tu nueva contraseña.', 'No se puede usar este enlace', 'Abre el enlace completo del correo o solicita otro en City Cards. Necesitas un enlace válido para restablecer la contraseña.', 'Enlace caducado o ya utilizado', 'Vuelve a City Cards, toca «Olvidé mi contraseña» y solicita un nuevo correo. Usa el enlace más reciente.', 'No se pudo verificar el enlace', 'Revisa tu conexión e inténtalo de nuevo o solicita otro correo en City Cards.', 'Nueva contraseña', 'Repite la nueva contraseña', 'Usa al menos 6 caracteres.', 'Mostrar contraseñas', 'Guardar nueva contraseña', 'Guardando…', 'Abrir City Cards', 'Copiar enlace para usar en la app', 'Enlace copiado. Vuelve a la app y toca «Usar enlace recibido».', 'Copia la dirección de abajo, vuelve a la app y toca «Usar enlace recibido».', 'Reintentar', 'Las contraseñas no coinciden.', 'Elige una contraseña más segura con letras, números y símbolos.', 'Elige una contraseña distinta de la anterior.', 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.', 'No se pudo guardar la contraseña. Inténtalo de nuevo.', 'Cuenta'],
  de: ['Zugang abschließen', 'Öffne den neuesten E-Mail-Link. Ist er abgelaufen, fordere in City Cards einen neuen an.', 'Link wird geprüft', 'Bitte warte, während wir den Zugang zu deinem Konto prüfen.', 'Neues Passwort wählen', 'Setze dein Passwort hier im Browser zurück und melde dich danach in City Cards an.', 'In City Cards fortfahren', 'Bestätigung oder neues Passwort über den Button in der App abschließen. Nutze das Gerät, auf dem du den Link angefordert hast.', 'E-Mail bestätigt', 'Bestätigung geprüft. Melde dich in City Cards mit E-Mail und Passwort an.', 'Passwort geändert', 'Melde dich jetzt in City Cards mit deinem neuen Passwort an.', 'Dieser Link kann nicht verwendet werden', 'Öffne den vollständigen E-Mail-Link oder fordere in City Cards einen neuen an. Ein gültiger Link ist erforderlich.', 'Link abgelaufen oder bereits verwendet', 'Wähle in City Cards „Passwort vergessen“ und fordere eine neue E-Mail an. Nutze den neuesten Link.', 'Link konnte nicht geprüft werden', 'Prüfe deine Verbindung und versuche es erneut oder fordere eine neue E-Mail an.', 'Neues Passwort', 'Neues Passwort wiederholen', 'Mindestens 6 Zeichen verwenden.', 'Passwörter anzeigen', 'Neues Passwort speichern', 'Speichern…', 'City Cards öffnen', 'Link für die App kopieren', 'Link kopiert. Wähle in der App „E-Mail-Link verwenden“.', 'Kopiere die Adresse unten und wähle in der App „E-Mail-Link verwenden“.', 'Erneut versuchen', 'Die Passwörter stimmen nicht überein.', 'Wähle ein stärkeres Passwort mit Buchstaben, Zahlen und Symbolen.', 'Wähle ein anderes Passwort als das bisherige.', 'Zu viele Versuche. Warte einige Minuten.', 'Passwort konnte nicht gespeichert werden. Bitte erneut versuchen.', 'Konto'],
  fr: ['Terminez votre accès', 'Ouvrez le lien le plus récent reçu par e-mail. S’il a expiré, demandez-en un autre dans City Cards.', 'Vérification du lien', 'Patientez pendant la vérification de l’accès à votre compte.', 'Choisissez votre nouveau mot de passe', 'Réinitialisez votre mot de passe ici dans le navigateur, puis revenez dans City Cards.', 'Continuez dans City Cards', 'Touchez le bouton pour terminer la confirmation ou choisir un nouveau mot de passe dans l’app. Utilisez l’appareil où vous avez demandé ce lien.', 'E-mail confirmé', 'Confirmation vérifiée. Revenez dans City Cards et connectez-vous avec votre e-mail et mot de passe.', 'Mot de passe modifié', 'Revenez dans City Cards et utilisez votre nouveau mot de passe.', 'Ce lien ne peut pas être utilisé', 'Ouvrez le lien complet de l’e-mail ou demandez-en un nouveau dans City Cards. Un lien valide est nécessaire.', 'Lien expiré ou déjà utilisé', 'Dans City Cards, choisissez « Mot de passe oublié » et demandez un nouvel e-mail. Utilisez le lien le plus récent.', 'Impossible de vérifier le lien', 'Vérifiez votre connexion et réessayez ou demandez un nouvel e-mail.', 'Nouveau mot de passe', 'Répétez le nouveau mot de passe', 'Utilisez au moins 6 caractères.', 'Afficher les mots de passe', 'Enregistrer le mot de passe', 'Enregistrement…', 'Ouvrir City Cards', 'Copier le lien pour l’app', 'Lien copié. Dans l’app, choisissez « Utiliser le lien reçu ».', 'Copiez l’adresse ci-dessous puis choisissez « Utiliser le lien reçu » dans l’app.', 'Réessayer', 'Les mots de passe ne correspondent pas.', 'Choisissez un mot de passe plus fort avec lettres, chiffres et symboles.', 'Choisissez un mot de passe différent du précédent.', 'Trop de tentatives. Patientez quelques minutes.', 'Impossible d’enregistrer le mot de passe. Réessayez.', 'Compte'],
  it: ['Completa l’accesso', 'Apri il link più recente ricevuto via email. Se è scaduto, richiedine un altro in City Cards.', 'Verifica del link', 'Attendi mentre verifichiamo l’accesso al tuo account.', 'Scegli la nuova password', 'Reimposta la password qui nel browser, poi torna a City Cards per accedere.', 'Continua in City Cards', 'Tocca il pulsante per completare la conferma o scegliere una nuova password nell’app. Usa il dispositivo da cui hai richiesto il link.', 'Email confermata', 'Conferma verificata. Torna a City Cards e accedi con email e password.', 'Password modificata', 'Torna a City Cards e accedi con la nuova password.', 'Questo link non può essere usato', 'Apri il link completo dell’email o richiedine uno nuovo in City Cards. È necessario un link valido.', 'Link scaduto o già utilizzato', 'In City Cards tocca «Password dimenticata» e richiedi una nuova email. Usa il link più recente.', 'Impossibile verificare il link', 'Controlla la connessione e riprova o richiedi una nuova email.', 'Nuova password', 'Ripeti la nuova password', 'Usa almeno 6 caratteri.', 'Mostra password', 'Salva nuova password', 'Salvataggio…', 'Apri City Cards', 'Copia link per l’app', 'Link copiato. Nell’app tocca «Usa il link ricevuto».', 'Copia l’indirizzo qui sotto e tocca «Usa il link ricevuto» nell’app.', 'Riprova', 'Le password non coincidono.', 'Scegli una password più sicura con lettere, numeri e simboli.', 'Scegli una password diversa dalla precedente.', 'Troppi tentativi. Attendi qualche minuto.', 'Impossibile salvare la password. Riprova.', 'Account'],
  tr: ['Erişiminizi tamamlayın', 'E-postadaki en son bağlantıyı açın. Süresi dolduysa City Cards uygulamasından yenisini isteyin.', 'Bağlantı kontrol ediliyor', 'Hesabınıza erişimi doğrularken lütfen bekleyin.', 'Yeni şifrenizi seçin', 'Şifrenizi burada tarayıcıda sıfırlayın, sonra giriş yapmak için City Cards uygulamasına dönün.', 'City Cards uygulamasında devam edin', 'Doğrulamayı tamamlamak veya yeni şifre seçmek için aşağıya dokunun. Bağlantıyı istediğiniz cihazı kullanın.', 'E-posta doğrulandı', 'Doğrulama tamamlandı. City Cards uygulamasına dönüp e-posta ve şifrenizle giriş yapın.', 'Şifre değiştirildi', 'City Cards uygulamasına dönüp yeni şifrenizle giriş yapın.', 'Bu bağlantı kullanılamıyor', 'E-postadaki tam bağlantıyı açın veya City Cards uygulamasından yenisini isteyin. Geçerli bir bağlantı gereklidir.', 'Bağlantının süresi doldu veya zaten kullanıldı', 'City Cards uygulamasında “Şifremi unuttum” seçeneğine dokunup yeni e-posta isteyin. En son bağlantıyı kullanın.', 'Bağlantı doğrulanamadı', 'Bağlantınızı kontrol edip tekrar deneyin veya yeni e-posta isteyin.', 'Yeni şifre', 'Yeni şifreyi tekrar girin', 'En az 6 karakter kullanın.', 'Şifreleri göster', 'Yeni şifreyi kaydet', 'Kaydediliyor…', 'City Cards uygulamasını aç', 'Bağlantıyı uygulama için kopyala', 'Bağlantı kopyalandı. Uygulamada “E-posta bağlantısını kullan” seçeneğine dokunun.', 'Aşağıdaki adresi kopyalayıp uygulamada “E-posta bağlantısını kullan” seçeneğine dokunun.', 'Tekrar dene', 'Şifreler eşleşmiyor.', 'Harf, sayı ve simgeler içeren daha güçlü bir şifre seçin.', 'Önceki şifreden farklı bir şifre seçin.', 'Çok fazla deneme yapıldı. Birkaç dakika bekleyin.', 'Şifre kaydedilemedi. Tekrar deneyin.', 'Hesap'],
};

export function buildAppLink(code = '', android = false) {
  const query = code ? `?code=${encodeURIComponent(code)}` : '';
  if (!android) return `${APP_RETURN}${query}`;
  return `intent://login-callback/${query}#Intent;scheme=com.samuellindermann.citycards;package=com.samuellindermann.citycards;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE)};end`;
}

export async function startAuthReturn(win = window, doc = document) {
  const el = id => doc.getElementById(id);
  const fragment = new URLSearchParams(win.location.hash.slice(1));
  const query = new URLSearchParams(win.location.search);
  const code = query.get('code') || fragment.get('code') || '';
  let accessToken = fragment.get('access_token') || '';
  const type = fragment.get('type') || query.get('type') || '';
  const hasError = ['error', 'error_code', 'error_description'].some(key => query.has(key) || fragment.has(key));
  const duplicatedCode = query.getAll('code').length > 1;
  // Do this before any request or navigation. Never persist tokens in browser storage.
  win.history.replaceState(null, '', win.location.pathname);
  const initialLanguage = (win.navigator.language || 'pt').slice(0, 2);
  let language = translations[initialLanguage] ? initialLanguage : 'en';
  let state = 'ready';
  let account = '';
  let errorKey = '';
  let copyMessage = '';
  let busy = false;
  const t = key => translations[language][keys.indexOf(key)];
  const android = /Android/i.test(win.navigator.userAgent || '');
  el('open-app').href = buildAppLink('', android);
  const setError = key => { errorKey = key; render(); };

  function render() {
    doc.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
    doc.title = `City Cards | ${t(`${state}Title`)}`;
    el('auth-page').dataset.state = state;
    el('title').textContent = t(`${state}Title`);
    el('description').textContent = t(`${state}Help`);
    for (const element of doc.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
    el('language').value = language;
    el('password-form').hidden = state !== 'reset';
    el('account').hidden = !account || state !== 'reset';
    el('account').textContent = account ? `${t('account')}: ${account}` : '';
    el('error').hidden = !errorKey;
    el('error').textContent = errorKey ? t(errorKey) : '';
    el('save-password').disabled = busy;
    el('save-password').textContent = t(busy ? 'saving' : 'save');
    el('retry').hidden = state !== 'network';
    el('open-app').hidden = ['checking', 'reset'].includes(state);
    el('copy-link').hidden = state !== 'handoff';
    el('copy-help').hidden = !copyMessage || state !== 'handoff';
    el('copy-help').textContent = copyMessage ? t(copyMessage) : '';
  }

  function show(next) {
    if (['invalid', 'expired', 'confirmed', 'success', 'ready'].includes(next)) {
      accessToken = '';
      account = '';
      el('password-form').reset();
    }
    state = next;
    errorKey = '';
    render();
  }

  async function request(path, options = {}) {
    const abort = new win.AbortController();
    const timeout = win.setTimeout(() => abort.abort(), 12000);
    try {
      return await win.fetch(`${API}${path}`, {
        ...options,
        headers: { apikey: PUBLIC_KEY, Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        credentials: 'omit', cache: 'no-store', redirect: 'error', signal: abort.signal,
      });
    } finally { win.clearTimeout(timeout); }
  }

  async function verify() {
    if (!accessToken) return show('invalid');
    show('checking');
    try {
      const response = await request('/user');
      if (!response.ok) {
        if (response.status >= 500 || response.status === 429) return show('network');
        accessToken = '';
        return show('expired');
      }
      const user = await response.json();
      if (!user?.id) { accessToken = ''; return show('invalid'); }
      if (type === 'recovery') {
        account = typeof user.email === 'string' ? user.email : '';
        show('reset');
      } else if (['signup', 'email', 'magiclink'].includes(type) && user.email_confirmed_at) {
        accessToken = '';
        show('confirmed');
      } else {
        accessToken = '';
        show('invalid');
      }
    } catch { show('network'); }
  }

  el('language').addEventListener('change', event => {
    language = translations[event.target.value] ? event.target.value : 'en';
    render();
  });
  el('retry').addEventListener('click', verify);
  el('show-password').addEventListener('change', event => {
    const type = event.target.checked ? 'text' : 'password';
    el('password').type = type;
    el('confirm-password').type = type;
  });
  el('password-form').addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || state !== 'reset' || !accessToken) return;
    const password = el('password').value;
    if (password.length < 6) return setError('hint');
    if (password !== el('confirm-password').value) return setError('mismatch');
    busy = true;
    errorKey = '';
    render();
    try {
      const response = await request('/user', { method: 'PUT', body: JSON.stringify({ password }) });
      if (response.ok) {
        accessToken = '';
        account = '';
        el('password-form').reset();
        show('success');
      } else if (response.status === 401 || response.status === 403) {
        accessToken = '';
        show('expired');
      } else if (response.status === 429) {
        setError('rate');
      } else {
        const body = await response.json().catch(() => ({}));
        setError(body.code === 'weak_password' ? 'weak' : body.code === 'same_password' ? 'same' : 'saveFailed');
      }
    } catch { setError('saveFailed'); }
    finally { busy = false; render(); }
  });
  el('copy-link').addEventListener('click', async () => {
    const link = `${WEB_RETURN}?code=${encodeURIComponent(code)}`;
    try {
      await win.navigator.clipboard.writeText(link);
      copyMessage = 'copied';
    } catch {
      copyMessage = 'copyFailed';
      el('manual-copy').value = link;
      el('manual-copy').hidden = false;
    }
    render();
  });

  if (hasError) {
    accessToken = '';
    show('expired');
  } else if (duplicatedCode) {
    accessToken = '';
    show('invalid');
  } else if (accessToken) {
    await verify();
  } else if (code) {
    el('open-app').href = buildAppLink(code, android);
    show('handoff');
  } else {
    show('ready');
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  startAuthReturn();
}
