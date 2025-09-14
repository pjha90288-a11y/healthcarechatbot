const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const intentRoutes = require('./routes/intent.routes');
const stepRoutes = require('./routes/step.routes');
const messageRoutes = require('./routes/message.routes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/intents', intentRoutes);
app.use('/api/steps', stepRoutes);
app.use('/api/messages', messageRoutes);

module.exports = app;
