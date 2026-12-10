(() => {
  const form = document.querySelector('#contractor-application');
  if (!form) return;
  const modal = document.querySelector('.contractor-confirmation');
  const submit = form.querySelector('[type="submit"]');
  const error = form.querySelector('.contractor-error');
  let busy = false;
  const roles = new Map([
    ['sales', ['Cold Caller & Appointment Setter', 'contractor-cold-caller-appointment-setter.html']],
    ['marketing', ['Instagram & Meta Ads Specialist', 'contractor-instagram-meta-ads-specialist.html']]
  ]);
  const fields = [
    ['firstName','First Name',80], ['lastName','Last Name',80], ['email','Email Address',254],
    ['telephone','Telephone Number',32], ['city','City',100], ['state','State',40],
    ['years','Years of Relevant Experience',5], ['availability','Availability',1000],
    ['experience','Describe Your Relevant Experience and Qualifications',2500]
  ];
  function parseApplication(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body) || body.website !== '' || body.consent !== 'on') return null;
    const role = roles.get(body.position);
    if (!role) return null;
    const applicationFields = body.position === 'marketing'
      ? [...fields, ['socialAccounts','Social Media Accounts You Have Managed',2500]]
      : fields;
    const entries = applicationFields.map(([key,label,limit]) => {
      if (typeof body[key] !== 'string') return null;
      const value = body[key].trim().normalize('NFC').replace(/\r\n?/g, '\n');
      if (!value || value.length > limit || /[<>\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)) return null;
      if (!['experience','availability','socialAccounts'].includes(key) && /[\n\t]/.test(value)) return null;
      return [key,label,value];
    });
    if (entries.some(entry => entry === null)) return null;
    const data = Object.fromEntries(entries.map(([key,,value]) => [key,value]));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
        !/^[+\d(). -]{7,32}$/.test(data.telephone) || data.telephone.replace(/\D/g,'').length < 7 ||
        !/^(?:CA|California)$/i.test(data.state) || !/^\d+(?:\.[05])?$/.test(data.years) || Number(data.years) > 80) return null;
    const message = [
      'Position: ' + role[0],
      ...entries.map(([,label,value]) => label + ': ' + value.replaceAll('\n','\n  ')),
      'Application contact consent: ' + 'I agree that StartWeb7 may contact me regarding my application.'
    ].join('\n');
    return { role, message };
  }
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

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    error.hidden = true;
    submit.disabled = true;
    try {
      const fields = Object.fromEntries(new FormData(form));
      const application = parseApplication({ ...fields, position: form.dataset.position });
      if (!application) throw new Error();
      const { role, message } = application;
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: [{ objectTypeId: '0-1', name: 'message', value: message }],
          context: { pageUri: new URL(role[1], 'https://startweb7.com').href, pageName: role[0] }
        }),
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(18000)
      });
      if (!response.ok) throw new Error();
      form.reset();
      fitResponses();
      modal.showModal();
    } catch {
      error.hidden = false;
    } finally {
      submit.disabled = false;
      busy = false;
    }
  });
  submit.disabled = false;
  modal.addEventListener('close', () => submit.focus());
})();
