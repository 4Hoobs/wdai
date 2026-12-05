const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const SECRET = 'le secret';
const sequelize = new Sequelize({ dialect: 'sqlite' });
const jwt = require('jsonwebtoken');

const Book = sequelize.define('Book', {
    title: {
        type: DataTypes.STRING, allowNull: false
    },
    author: {
        type: DataTypes.STRING, allowNull: false
    },
    year: {
        type: DataTypes.INTEGER, allowNull: true
    }

});

const app = express();
app.use(express.json());


function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid or missing token' }); }
}

app.get('/api/books', async (req, res) => {
    res.json(await Book.findAll());
});

app.get('/api/books/:bookid', async (req, res) => {
    const book = await Book.findByPk(req.params.bookid);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
});

app.post('/api/books',auth, async (req, res) => {
    const { title, author, year } = req.body;
    if (!title || !author) {
        return res.status(400).json({ error: 'Title and author are required fields' });
    }

    const book = await Book.create({ title, author, year });
    res.status(201).json(book); // .json sends
});


app.delete('/api/books/:bookid', auth, async (req, res) => {
    const book = await Book.findByPk(req.params.bookid);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    await book.destroy();
    res.status(204).send(); //this also sends
});

sequelize.sync().then(() => {
    app.listen(3001, () => console.log('Listening to books on port 3001'));
}).catch((err) => console.error(err));





