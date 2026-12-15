/* Telegram Mini App bridge. Works in a normal browser too. */
(function () {
  const webApp = window.Telegram && window.Telegram.WebApp;
  const user = webApp && webApp.initDataUnsafe && webApp.initDataUnsafe.user;

  window.FARM_V5_TELEGRAM = {
    available: !!webApp,
    userId: user && user.id ? String(user.id) : '',
    firstName: user && user.first_name ? user.first_name : '',
    username: user && user.username ? user.username : ''
  };

  if (!webApp) return;

  try {
    webApp.ready();
    webApp.expand();
    if (webApp.setHeaderColor) webApp.setHeaderColor('#173b2b');
    if (webApp.setBackgroundColor) webApp.setBackgroundColor('#f3f6f1');
    document.documentElement.classList.add('telegram-mini-app');
  } catch (error) {
    console.warn('Farm V5 Telegram setup:', error);
  }
})();
