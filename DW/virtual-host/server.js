import vhost from 'vhost';
import express from 'express';
const app = express();

const app1 = express.Router();
const app2 = express.Router();


app1.get('/', (req, res, next) => {
  res.json('Esta es la app 1');
});

app2.get('/', (req, res, next) => {
  res.json('Esta es la app 2');
});

app.use(vhost('localhost', app1));
app.use(vhost('liambialy.localhost', app2));

app.listen(3000, () => console.log('servidor funcionando'));
