const prisma = require('../banco_de_dados/prisma');

exports.create = async (req, res) => {
    try {
        const { name, phone, message } = req.body || {};
        if (!name || !phone || !message) {
            return res.status(400).json({ error: 'name, phone e message sao obrigatorios.' });
        }

        const createdMessage = await prisma.message.create({
            data: { name, phone, message }
        });

        res.status(201).json(createdMessage);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel enviar a mensagem.' });
    }
};

exports.getAll = async (req, res) => {
    try {
        const messages = await prisma.message.findMany({
            orderBy: { createdAt: 'desc' }
        });

        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel listar as mensagens.' });
    }
};
