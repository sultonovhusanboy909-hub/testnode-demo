const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Salom Dunyo!'));

app.listen(port, '127.0.0.1', () => console.log(`Ilova ${port}-portda ishlayapti`));
