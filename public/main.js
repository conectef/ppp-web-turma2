document.getElementById('loginForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('errorMsg');
  errorMsg.textContent = '';

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.status === 200) {
      // Salva token no localStorage antes de redirecionar
      localStorage.setItem('token', data.token);
      window.location.href = data.redirect;
    } else {
      errorMsg.textContent = data.message || 'Erro ao autenticar.';
    }
  } catch (err) {
    errorMsg.textContent = 'Falha de conexão com o servidor.';
  }
});
