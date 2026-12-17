const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });
app.use(unblocker);
app.use(express.static(__dirname + '/public'));

// /go?q=... turns an address or search into a proxied URL
app.get('/go', (req, res) => {
  let q = String(req.query.q || '').trim();
  if (!q) return res.redirect('/');
  if (!/^https?:\/\//i.test(q)) {
    q = /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(q) ? 'https://' + q
      : 'https://duckduckgo.com/html/?q=' + encodeURIComponent(q);
  }
  res.redirect('/proxy/' + q);
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('Running on http://localhost:' + port)).on('upgrade', unblocker.onUpgrade);
