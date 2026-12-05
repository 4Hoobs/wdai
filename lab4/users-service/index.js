const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = 'le secret';


const sequelize = new Sequelize({ dialect: 'sqlite' })

const User = sequelize.define('User', {
    email: {
        type: DataTypes.STRING, allowNull: false, unique: true
    },
    password: {
        type: DataTypes.STRING, allowNull: false
    }

});




const app = express();
app.use(express.json());

app.post('/api/register', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required fields' })
    }
    if (await User.findOne({ where: { email } })) {
        return res.status(409).json({ error: 'Email already registered' });
    }
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ email, password: hashed })
    res.status(201).json({ id: user.id });
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required fields' });
    }
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: '1h' });
    res.status(200).json({ token, userId: user.id });
});

sequelize.sync().then(() => app.listen(3003, () => console.log('Users on 3003')));