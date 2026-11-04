import { track } from './analytics';

// Demo booking: validates the form, then opens WhatsApp with the details filled in.
// Nothing is stored on the site; the request reaches us when the visitor presses Send.
const form = document.querySelector<HTMLFormElement>('[data-demo-form]');
const thanks = document.querySelector<HTMLElement>('[data-demo-thanks]');
const reopen = document.querySelector<HTMLAnchorElement>('[data-demo-reopen]');

const messages: Record<string, string> = {
  name: 'Please enter your name.',
  clinic: 'Please enter your clinic name.',
  area: 'Please enter your area, for example Jayanagar.',
  specialty: 'Please choose a specialty.',
  doctors: 'Please enter the number of doctors (1 to 100).',
  phone: 'Please enter a valid phone number, with at least 10 digits.',
  date: 'Please choose a date from today onwards.',
  time: 'Please choose a preferred time.',
};

type Field = HTMLInputElement | HTMLSelectElement;

// The date is a hidden input behind the date picker: required means "a day was picked".
function check(field: Field): boolean {
  const ok = field.type === 'hidden' ? field.value !== '' : field.checkValidity();
  field.toggleAttribute('aria-invalid', !ok);
  if (field.type === 'hidden' && !ok) field.closest('[data-datepicker]')?.dispatchEvent(new Event('dp:invalid'));
  const error = document.getElementById(`e-${field.name}`);
  if (error) error.textContent = ok ? '' : (messages[field.name] ?? '');
  return ok;
}

const readableDate = (value: string): string =>
  new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

function buildMessage(f: HTMLFormElement): string {
  const v = (name: string): string => String(new FormData(f).get(name) ?? '').trim();
  return [
    "Hi, I'd like to book an OwnClinic demo.",
    `Name: ${v('name')}`,
    `Clinic: ${v('clinic')}`,
    `Area: ${v('area')}`,
    `Specialty: ${v('specialty')}`,
    `Doctors: ${v('doctors')}`,
    `Phone: ${v('phone')}`,
    `Preferred date: ${readableDate(v('date'))}`,
    `Preferred time: ${v('time')}`,
  ].join('\n');
}

if (form && thanks) {
  form.noValidate = true;
  const whatsapp = form.dataset['whatsapp'] ?? '';
  const fields = Array.from(form.querySelectorAll<Field>('input[required], select[required]'));
  fields.forEach((f) => f.addEventListener(f.type === 'hidden' ? 'change' : 'blur', () => { if (f.value) check(f); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const honeypot = form.querySelector<HTMLInputElement>('input[name="company-website"]');
    if (honeypot?.value) return;
    const invalid = fields.filter((f) => !check(f));
    const first = invalid[0];
    if (first) {
      (first.type === 'hidden' ? first.closest('[data-datepicker]')?.querySelector<HTMLElement>('[data-dp-trigger]') : first)?.focus();
      return;
    }

    const errorBox = form.querySelector<HTMLElement>('[data-form-error]');
    if (!whatsapp) {
      if (errorBox) errorBox.textContent = 'Sorry, online booking isn’t available right now.';
      return;
    }
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(buildMessage(form))}`;
    track('Form Submit');
    if (reopen) reopen.href = url;
    window.open(url, '_blank', 'noopener');
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });
}
