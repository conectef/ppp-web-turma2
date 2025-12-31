const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();
const PORT = 4000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Rotas de autenticação e integração com a API serão adicionadas aqui

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    // API espera nome e senha
    const apiRes = await axios.post('http://localhost:3000/api/login', {
      nome: username,
      senha: password
    });
    if (apiRes.status === 200 && apiRes.data.token) {
      // Decodifica papel do usuário (gerente/garcom) se vier no token ou resposta
      // Agora exige que o tipo venha da API
      const tipo = apiRes.data.tipo;
      if (!tipo) {
        return res.status(500).json({ message: 'Tipo de usuário não retornado pela API.' });
      }
      res.json({ redirect: tipo === 'gerente' ? '/dashboard-gerente' : '/dashboard-garcom', token: apiRes.data.token });
    } else {
      res.status(401).json({ message: 'Credenciais inválidas.' });
    }
  } catch (err) {
    if (err.response && err.response.status === 401) {
      res.status(401).json({ message: 'Credenciais inválidas.' });
    } else {
      res.status(500).json({ message: 'Erro ao conectar à API.' });
    }
  }
});

app.get('/pedidos', async (req, res) => {
  try {
    const auth = req.headers['authorization'];
    if (!auth) return res.status(403).json({ message: 'Token não informado.' });
    const apiRes = await axios.get('http://localhost:3000/api/pedidos', {
      headers: { Authorization: auth }
    });
    res.status(apiRes.status).json(apiRes.data);
  } catch (err) {
    if (err.response) {
      res.status(err.response.status).json({ message: err.response.data.message || 'Erro na API.' });
    } else {
      res.status(500).json({ message: 'Erro de conexão com a API.' });
    }
  }
});

app.get('/dashboard-garcom', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard-garcom.html'));
});

app.get('/dashboard-gerente', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard-gerente.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
