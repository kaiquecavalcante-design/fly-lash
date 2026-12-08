const prisma = require('../banco_de_dados/prisma');

exports.create = async (req, res) => {
    try {
        const { name, phone, service, date } = req.body || {};
        if (!name || !phone || !service || !date) {
            return res.status(400).json({ error: 'name, phone, service e date sao obrigatorios.' });
        }

        const appointment = await prisma.appointment.create({
            data: { name, phone, service, date: new Date(date) }
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel criar o agendamento.' });
    }
};

exports.getAll = async (req, res) => {
    try {
        const appointments = await prisma.appointment.findMany({
            orderBy: { date: 'asc' }
        });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel listar os agendamentos.' });
    }
};
