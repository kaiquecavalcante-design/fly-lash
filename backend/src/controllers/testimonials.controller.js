const prisma = require('../banco_de_dados/prisma');

exports.getAll = async (req, res) => {
    try {
        const testimonials = await prisma.testimonial.findMany({
            orderBy: { id: 'desc' }
        });

        res.json(testimonials);
    } catch (error) {
        res.status(500).json({ error: 'Nao foi possivel listar os depoimentos.' });
    }
};
