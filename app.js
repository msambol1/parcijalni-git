const express = require('express');
const app = express();
const path = require('path');
const router = express.Router();


router.get('/', function (req, res) {
  res.sendFile(path.join(__dirname + '/index.html'));
});

app.use('/assets', express.static(__dirname + '/assets'));
app.use('/', router);


router.get('/random', (req, res) => {
  const num = Math.floor(Math.random() * 100) + 1;
  res.send(`Nasumičan broj: ${num}`);
});

app.listen(process.env.port || 3000);
console.log('Running at Port 3000');