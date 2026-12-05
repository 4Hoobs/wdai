const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const SECRET = 'le secret';
const sequelize = new Sequelize({ dialect: 'sqlite' });
const jwt = require('jsonwebtoken');

const Order = sequelize.define('Order', {
    userId: {
        type: DataTypes.INTEGER, allowNull: false
    },
    bookId: {
        type: DataTypes.INTEGER, allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER, allowNull: false
    }
});

const BOOKS_URL = 'http://localhost:3001/api/books';
const app = express();
app.use(express.json());


function auth(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"
    try { req.user = jwt.verify(token, SECRET); next(); }
    catch { res.status(401).json({ error: 'Invalid or missing token' }); }
}
async function bookExists(bookId) {
    const r = await fetch(`${BOOKS_URL}/${bookId}`);
    return r.ok;
}


app.get('/api/orders/:userId', async (req, res) => {
    res.json(await Order.findAll({ where: { userId: req.params.userId } }));
});



app.post('/api/orders', auth, async (req, res) => {
    const { userId, bookId, quantity } = req.body;
    if (!userId || !bookId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ error: 'userId, bookId and positive integer quantity required' });
    }
    if (userId !== req.user.userId) {
        return res.status(403).json({ error: 'Cannot create orders for another user' });
    }
    try {
        if (!(await bookExists(bookId))) return res.status(400).json({ error: 'Book does not exist' });
    } catch {
        return res.status(503).json({ error: 'Books service unavailable' });
    }
    const order = await Order.create({ userId, bookId, quantity });
    res.status(201).json({ id: order.id });
});


app.patch('/api/orders/:orderId', auth, async (req, res) => {
    const order = await Order.findByPk(req.params.orderId);
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    if (order.userId !== req.user.userId) {
        return res.status(403).json({ error: 'Cannot update orders for another user' });
    }
    const { quantity, bookId } = req.body;
    const changes = {};
    if (quantity !== undefined) {
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ error: 'Quantity must be a positive integer' });
        }
        changes.quantity = quantity;

    }
    if (bookId !== undefined) {
        try {
            if (!(await bookExists(bookId))) return res.status(400).json({ error: 'Book does not exist' });
        } catch {
            return res.status(503).json({ error: 'Books service unavailable' });
        }
        changes.bookId = bookId;
    }
    if (Object.keys(changes).length === 0) {
        return res.status(400).json({ error: 'No changes were made' });
    }
    await order.update(changes);
    res.status(200).json(order); //this also sends
});

app.delete('/api/orders/:orderId', auth, async (req, res) => {
    const order = await Order.findByPk(req.params.orderId);
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    if (order.userId !== req.user.userId) {
        return res.status(403).json({ error: 'Cannot delete orders for another user' });
    }
    await order.destroy();
    res.status(204).send(); //this also sends
});

sequelize.sync().then(() => {
    app.listen(3002, () => console.log('Listening to orders on port 3002'));
}).catch((err) => console.error(err));





