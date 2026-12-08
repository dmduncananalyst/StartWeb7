(() => {
  const form = document.querySelector('#contractor-application');
  if (!form) return;
  const modal = document.querySelector('.contractor-confirmation');
  const submit = form.querySelector('[type="submit"]');
  const error = form.querySelector('.contractor-error');
  let busy = false;
  let widget;
  const textareas = [...form.querySelectorAll('textarea')];
  function fitResponses() {
    for (const field of textareas) {
      field.style.height = 'auto';
      const border = field.offsetHeight - field.clientHeight;
      field.style.height = (field.scrollHeight + border) + 'px';
    }
  }
  for (const field of textareas) field.addEventListener('input', fitResponses);
  window.addEventListener('resize', fitResponses);
  fitResponses();

  const challenge = fetch(form.action, { cache: 'no-store' }).then(async response => {
    if (!response.ok) return false;
    const config = await response.json();
    const { siteKey } = config;
    if (typeof siteKey !== 'string' || !siteKey) return false;
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    await new Promise(resolve => window.turnstile.ready(resolve));
    widget = window.turnstile.render(form.querySelector('.contractor-challenge'), {
      sitekey: siteKey, action: 'contractor_application', size: 'flexible', 'response-field': false
    });
    return true;
  }).catch(() => false);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    error.hidden = true;
    submit.disabled = true;
    try {
      const ready = await challenge;
      if (!ready) throw new Error();
      const token = window.turnstile.getResponse(widget);
      if (!token) throw new Error();
      const fields = Object.fromEntries(new FormData(form));
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, position: form.dataset.position, token }),
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok || (await response.json()).received !== true) throw new Error();
      form.reset();
      fitResponses();
      modal.showModal();
    } catch {
      error.hidden = false;
    } finally {
      if (widget !== undefined) window.turnstile.reset(widget);
      submit.disabled = false;
      busy = false;
    }
  });
  modal.addEventListener('close', () => submit.focus());
})();
