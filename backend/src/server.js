require('dotenv').config();

const express = require('express');
const cors = require('cors');

const servicesRoutes = require('./routes/services.routes');
const appointmentsRoutes = require('./routes/appointments.routes');
const messagesRoutes = require('./routes/messages.routes');
const testimonialsRoutes = require('./routes/testimonials.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ status: 'ok', project: 'Fly Lash', message: 'API do Fly Lash no ar.' });
});

app.use('/services', servicesRoutes);
app.use('/appointments', appointmentsRoutes);
app.use('/messages', messagesRoutes);
app.use('/testimonials', testimonialsRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Rota nao encontrada.' });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}

module.exports = app;
