import express from 'express';
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hola mundo con node, express y docker!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});