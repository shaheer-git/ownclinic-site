import { track } from './analytics';

// Inline validation and background submit for the Netlify demo form.
const form = document.querySelector<HTMLFormElement>('[data-demo-form]');
const thanks = document.querySelector<HTMLElement>('[data-demo-thanks]');

const messages: Record<string, string> = {
  name: 'Please enter your name.',
  clinic: 'Please enter your clinic name.',
  area: 'Please enter your area, for example Jayanagar.',
  specialty: 'Please choose a specialty.',
  doctors: 'Please enter the number of doctors (1 to 100).',
  phone: 'Please enter a valid phone number, with at least 10 digits.',
  time: 'Please choose a preferred time.',
};

type Field = HTMLInputElement | HTMLSelectElement;

function check(field: Field): boolean {
  const ok = field.checkValidity();
  field.toggleAttribute('aria-invalid', !ok);
  const error = document.getElementById(`e-${field.name}`);
  if (error) error.textContent = ok ? '' : (messages[field.name] ?? '');
  return ok;
}

if (form && thanks) {
  form.noValidate = true;
  const fields = Array.from(form.querySelectorAll<Field>('input[required], select[required]'));
  fields.forEach((f) => f.addEventListener('blur', () => { if (f.value) check(f); }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = fields.filter((f) => !check(f));
    if (invalid.length) { invalid[0]?.focus(); return; }

    const errorBox = form.querySelector<HTMLElement>('[data-form-error]');
    const send = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (errorBox) errorBox.textContent = '';
    if (send) send.disabled = true;
    try {
      const data = new URLSearchParams();
      new FormData(form).forEach((v, k) => data.append(k, String(v)));
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() });
      if (!res.ok) throw new Error(String(res.status));
      track('Form Submit');
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    } catch {
      if (errorBox) errorBox.textContent = 'Sorry, that did not send. Please try again in a moment.';
    } finally {
      if (send) send.disabled = false;
    }
  });
}
