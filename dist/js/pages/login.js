/* ----------------------------------------------------------------------------
   PAGE · LOGIN  —  فایل: login.html
   ---------------------------------------------------------------------------- */
PAGES['login'] = function () {
try {
function togglePass() { const x = document.getElementById('pass'); x.type = x.type === 'password' ? 'text' : 'password' }
window.togglePass = togglePass;

const form = document.querySelector('form[data-prevent]');
const submit = form.querySelector('[type="submit"]');
const note = document.createElement('p');
note.setAttribute('role', 'alert');
form.append(note);
form.addEventListener('submit', async () => {
  try {
    await mgApi('login', { id: form.querySelector('input').value, password: document.getElementById('pass').value,
      remember: form.querySelector('[type="checkbox"]').checked });
    location.href = mgUrl('index.html');
  } catch (err) { note.textContent = err.message; }
});
mgApi('me').then(({ user }) => {
  if (!user) return;
  note.textContent = `${user.name}، شما وارد شده‌اید. `;
  const out = document.createElement('button');
  out.type = 'button'; out.textContent = 'خروج';
  out.onclick = () => mgApi('logout', {}).then(() => location.reload());
  note.append(out);
  if (user.admin) { const a = document.createElement('a'); a.href = '/admin'; a.textContent = ' پنل مدیریت'; note.append(a); }
  submit.disabled = true;
}).catch(() => {});
} catch (e) { console.error('MERGEN JS [PAGE login]:', e); }
};
