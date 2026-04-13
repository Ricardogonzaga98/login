const express = require('express');
const app = express();
app.use(express.json());

let filmes = [];
let estilos = [];
let filmeIdCounter = 1;
let estiloIdCounter = 1;

const validateFilme = (data) => {
  const { titulo, estilo, ano, duracao, foto, sinopse, video } = data;
  if (!titulo || typeof titulo !== 'string' || titulo.length > 30) return 'Título é obrigatório e deve ter até 30 caracteres.';
  if (!estilo || typeof estilo !== 'number') return 'Estilo é obrigatório e deve ser um ID numérico.';
  if (!ano || typeof ano !== 'string' || ano.length !== 4) return 'Ano é obrigatório e deve ter 4 caracteres.';
  if (!duracao || typeof duracao !== 'string' || duracao.length > 3) return 'Duração é obrigatória e deve ter até 3 caracteres.';
  if (foto && typeof foto !== 'string') return 'Foto deve ser texto.';
  if (sinopse && typeof sinopse !== 'string') return 'Sinopse deve ser texto.';
  if (video && typeof video !== 'string') return 'Vídeo deve ser texto.';
  return null;
};

const validateEstilo = (data) => {
  const { nome } = data;
  if (!nome || typeof nome !== 'string' || nome.length > 15) return 'Nome do estilo é obrigatório e deve ter até 15 caracteres.';
  return null;
};

const findEstilo = (id) => estilos.find((e) => e.id === Number(id) && !e.deleted);

// FILMES
app.post('/filmes', (req, res) => {
  const error = validateFilme(req.body);
  if (error) return res.status(400).json({ error });

  const estilo = findEstilo(req.body.estilo);
  if (!estilo) return res.status(400).json({ error: 'Estilo não encontrado.' });

  const filme = {
    id: filmeIdCounter++,
    titulo: req.body.titulo,
    estilo: estilo.id,
    ano: req.body.ano,
    duracao: req.body.duracao,
    foto: req.body.foto || null,
    sinopse: req.body.sinopse || null,
    video: req.body.video || null,
    deleted: false,
  };

  filmes.push(filme);
  res.status(201).json(filme);
});

app.get('/filmes', (req, res) => {
  const nome = req.query.nome ? String(req.query.nome).toLowerCase() : null;
  const response = filmes
    .filter((f) => !f.deleted)
    .filter((f) => (nome ? f.titulo.toLowerCase().includes(nome) : true));
  res.json(response);
});

app.get('/filmes/:id', (req, res) => {
  const filme = filmes.find((f) => f.id === Number(req.params.id) && !f.deleted);
  if (!filme) return res.status(404).json({ error: 'Filme não encontrado.' });
  res.json(filme);
});

app.put('/filmes/:id', (req, res) => {
  const filme = filmes.find((f) => f.id === Number(req.params.id) && !f.deleted);
  if (!filme) return res.status(404).json({ error: 'Filme não encontrado.' });

  const error = validateFilme(req.body);
  if (error) return res.status(400).json({ error });

  const estilo = findEstilo(req.body.estilo);
  if (!estilo) return res.status(400).json({ error: 'Estilo não encontrado.' });

  filme.titulo = req.body.titulo;
  filme.estilo = estilo.id;
  filme.ano = req.body.ano;
  filme.duracao = req.body.duracao;
  filme.foto = req.body.foto || null;
  filme.sinopse = req.body.sinopse || null;
  filme.video = req.body.video || null;

  res.json(filme);
});

app.delete('/filmes/:id', (req, res) => {
  const filme = filmes.find((f) => f.id === Number(req.params.id) && !f.deleted);
  if (!filme) return res.status(404).json({ error: 'Filme não encontrado.' });
  filme.deleted = true;
  res.json({ message: 'Filme removido logicamente.' });
});

// ESTILOS
app.post('/estilos', (req, res) => {
  const error = validateEstilo(req.body);
  if (error) return res.status(400).json({ error });

  const estilo = {
    id: estiloIdCounter++,
    nome: req.body.nome,
    deleted: false,
  };

  estilos.push(estilo);
  res.status(201).json(estilo);
});

app.get('/estilos', (req, res) => {
  const nome = req.query.nome ? String(req.query.nome).toLowerCase() : null;
  const response = estilos
    .filter((e) => !e.deleted)
    .filter((e) => (nome ? e.nome.toLowerCase().includes(nome) : true));
  res.json(response);
});

app.get('/estilos/:id', (req, res) => {
  const estilo = findEstilo(req.params.id);
  if (!estilo) return res.status(404).json({ error: 'Estilo não encontrado.' });
  res.json(estilo);
});

app.put('/estilos/:id', (req, res) => {
  const estilo = estilos.find((e) => e.id === Number(req.params.id) && !e.deleted);
  if (!estilo) return res.status(404).json({ error: 'Estilo não encontrado.' });

  const error = validateEstilo(req.body);
  if (error) return res.status(400).json({ error });

  estilo.nome = req.body.nome;
  res.json(estilo);
});

app.delete('/estilos/:id', (req, res) => {
  const estilo = estilos.find((e) => e.id === Number(req.params.id) && !e.deleted);
  if (!estilo) return res.status(404).json({ error: 'Estilo não encontrado.' });
  estilo.deleted = true;
  res.json({ message: 'Estilo removido logicamente.' });
});

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});