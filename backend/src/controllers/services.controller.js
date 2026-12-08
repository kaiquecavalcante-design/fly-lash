const prisma = require('../banco_de_dados/prisma');

exports.getAll = async (req, res) => {
    try {
        const services = await prisma.service.findMany({
            orderBy: { price: 'asc' }
        });

        res.json(services);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel listar os servicos.' });
    }
};
