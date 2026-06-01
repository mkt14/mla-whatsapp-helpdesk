const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('MLA WhatsApp Helpdesk API Running');
});

app.post('/webhook', (req, res) => {
  console.log('Incoming message:', JSON.stringify(req.body, null, 2));
  res.status(200).send('EVENT_RECEIVED');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
