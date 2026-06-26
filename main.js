const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

app.use(express.json());

const userModel = require('../backend/models/user');

app.get('/', (req, res) => {
    res.send('Working...');
});

app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/register', async (req, res) => {
    const {email, password} = req.body;

    const existsUsers = await userModel.findOne({email});
    if(existsUsers) {
        return res.status(400).json({ message: 'User already exists'});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
        email,
        password: hashedPassword,
    });

    return res.status(201).json({message: 'User created successfully'});
})

app.post('/login', async (req, res) => {
    const {email, password} = req.body;

    // Validate that email and password are provided in request body.
    if(!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    // Check that email is in a valid format.
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailRegex.test(email)) {
        return res.status(400).json({ message : "Invalid email format"});
    }

    // If user does not exist in the system, return an error.
    const user = await userModel.findOne({email});
    if(!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    // If password is incorrect, return an error.
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) {
        return res.status(400).json( {message: 'incorrect password'});
    }

    // If login is successful, return a success message
    return res.status(200).json({ message: 'You are login' });
})

app.listen('8000', () => {
    console.log('Server running in port 8000');
});