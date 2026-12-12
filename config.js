window.REMODEL_API_URL = 'https://script.google.com/macros/s/AKfycbx0JDHzfbx-7olxUTEpiMWwsC06NnBNSdYodlHUX0RkJd1wmM-4lLXO7M1XOUv7fuli/exec';

(() => {
  const url = window.REMODEL_API_URL;

  const storageKey =
    'remodel-hq-remembered:' +
    location.pathname
      .replace(/index\.html$/, '')
      .replace(/\/?$/, '/');

  const key = new URLSearchParams(
    location.hash.slice(1)
  ).get('key');

  if (key === null) return;

  try {
    history.replaceState(
      null,
      '',
      location.pathname + location.search
    );
  } catch (err) {}

  if (key.length < 32 || key.length > 256) return;

  try {
    localStorage.removeItem(storageKey);
  } catch (err) {}

  document.addEventListener(
    'DOMContentLoaded',
    async () => {

      const form =
        document.getElementById('loginForm');

      if (!form) return;

      form.querySelector('#apiEndpoint').value =
        url;

      form.querySelector('#accessKey').value =
        key;

      const remember =
        form.querySelector('#rememberDevice');

      if (remember) {
        remember.checked = true;
      }

      await connect(form);

    },
    { once: true }
  );

})();
