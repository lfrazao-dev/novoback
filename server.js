const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.get('/usuarios', (req, res) => {
  try {
 
    const data = fs.readFileSync('usuarios.json', 'utf8');
    const usuarios = JSON.parse(data);
    
    res.status(200).json(usuarios);
  } catch (error) {
   
    console.error('Erro ao ler ou parsear o arquivo', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
});


app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
