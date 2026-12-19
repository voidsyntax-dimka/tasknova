(() => {
  'use strict';
  const client = window.tasknovaSupabase;
  const status = document.getElementById('account-status');
  const signupForm = document.getElementById('signup-form');
  const loginForm = document.getElementById('login-form');
  const tabs = [...document.querySelectorAll('.account-tab')];
  document.getElementById('account-year').textContent = new Date().getFullYear();

  function message(text, type = '') {
    status.textContent = text;
    status.className = `account-status${type ? ` ${type}` : ''}`;
  }
  function setMode(mode) {
    const isSignup = mode === 'signup';
    signupForm.hidden = !isSignup;
    loginForm.hidden = isSignup;
    tabs.forEach(tab => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    message(client ? (isSignup ? 'Create an account to sync your learning progress.' : 'Sign in to continue your learning.') : 'Account service is not configured yet. Follow the Supabase setup guide included in this project.');
  }
  tabs.forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));

  if (!client) {
    message('Account setup is not connected yet. No password will be collected. Complete SUPABASE-SETUP.md and add your project URL and publishable key first.', 'error');
    signupForm.querySelector('button[type="submit"]').disabled = true;
    loginForm.querySelector('button[type="submit"]').disabled = true;
  } else {
    client.auth.getSession().then(({ data, error }) => {
      if (error) message('Could not check your session. Please try again.', 'error');
      else if (data.session) window.location.replace('dashboard.html');
      else message('Account service connected. You can create an account or sign in.');
    });
  }

  signupForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!client) return;
    const form = new FormData(signupForm);
    const displayName = String(form.get('displayName') || '').trim();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    if (!form.get('acknowledge')) return message('Please confirm that you have reviewed the account eligibility rules.', 'error');
    const button = signupForm.querySelector('button[type="submit"]');
    button.disabled = true; button.textContent = 'Creating account…';
    try {
      const options = { data: { display_name: displayName } };
      if (location.protocol !== 'file:') options.emailRedirectTo = `${location.origin}/dashboard.html`;
      const { data, error } = await client.auth.signUp({ email, password, options });
      if (error) throw error;
      if (data.session) {
        message('Account created. Opening your dashboard…', 'success');
        window.location.assign('dashboard.html');
      } else {
        message('Check your email for the confirmation link. After confirming, return here and sign in.', 'success');
        setMode('login');
      }
    } catch (error) {
      message(error.message || 'We could not create your account. Please try again.', 'error');
    } finally {
      button.disabled = false; button.innerHTML = 'Create my account <span>↗</span>';
    }
  });

  loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!client) return;
    const form = new FormData(loginForm);
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const button = loginForm.querySelector('button[type="submit"]');
    button.disabled = true; button.textContent = 'Signing in…';
    try {
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      message('Signed in. Opening your dashboard…', 'success');
      window.location.assign('dashboard.html');
    } catch (error) {
      message(error.message || 'Sign-in failed. Check your details and try again.', 'error');
    } finally {
      button.disabled = false; button.innerHTML = 'Sign in <span>↗</span>';
    }
  });
  setMode('signup');
})();
