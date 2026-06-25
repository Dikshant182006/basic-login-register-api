const express = require('express');
const app = express();

app.use(express.json());

const users = [];

app.get('/', (req, res) => {
    res.send('Working...');
});

app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/register', (req, res) => {
    const {email, password} = req.body;

    const existsUsers = users.find(user => user.email === email);
    if(existsUsers) {
        return res.status(400).json({ message: 'User already exists'});
    }

    users.push( {email , password });
    return res.status(201).json( {message: 'User created successfully' });

})

app.post('/login', (req, res) => {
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
    const user = users.find(user => user.email === email);
    if(!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    // If password is incorrect, return an error.
    if(user.password != req.body.password) {
        return res.status(400).json( {message: 'incorrect password'});
    }

    // If login is successful, return a success message
    return res.status(200).json({ message: 'You are login' });
})

app.listen('8000', () => {
    console.log('Server running in port 8000');
});