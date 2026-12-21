const PASSWORD = 'msdesign2005';
const KEY = 'portfolio_auth';

function checkAuth() {
  if (sessionStorage.getItem(KEY) === 'true') return;

  const overlay = document.createElement('div');
  overlay.id = 'auth-overlay';
  overlay.innerHTML = `
    <div class="auth-box">
      <p class="auth-logo">SM</p>
      <h2>Protected Work</h2>
      <p class="auth-sub">This case study is password protected. Request access from <a href="mailto:srichandm@gmail.com">Srichand</a>.</p>
      <div class="auth-field">
        <input type="password" id="auth-input" placeholder="Enter password" autocomplete="off" />
        <button id="auth-btn">View</button>
      </div>
      <p class="auth-error" id="auth-error"></p>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  document.getElementById('auth-input').focus();

  function attempt() {
    const val = document.getElementById('auth-input').value;
    if (val === PASSWORD) {
      sessionStorage.setItem(KEY, 'true');
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        overlay.remove();
        document.body.style.overflow = '';
      }, 300);
    } else {
      const err = document.getElementById('auth-error');
      err.textContent = 'Incorrect password.';
      document.getElementById('auth-input').value = '';
      document.getElementById('auth-input').focus();
    }
  }

  document.getElementById('auth-btn').addEventListener('click', attempt);
  document.getElementById('auth-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') attempt();
  });
}

checkAuth();
