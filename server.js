const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = 5000;

const users = [];

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/register', (req, res) => {
    const { username, password, role } = req.body;

    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
        return res.status(400).json({ 
            success: false, 
            message: 'Username sudah terdaftar!' 
        });
    }
    
    const userRole = role || 'mahasiswa';
    
    const newUser = {
        id: users.length + 1,
        username,
        password,
        role: userRole
    };
    
    users.push(newUser);
    
    res.json({ 
        success: true, 
        message: 'Registrasi berhasil!',
        user: {
            id: newUser.id,
            username: newUser.username,
            role: newUser.role
        }
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
        return res.status(401).json({ 
            success: false, 
            message: 'Username atau password salah!' 
        });
    }
    
    res.json({ 
        success: true, 
        message: 'Login berhasil!',
        user: {
            id: user.id,
            username: user.username,
            role: user.role
        }
    });
});

app.get('/api/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ 
            success: false, 
            message: 'User tidak ditemukan!' 
        });
    }
    
    res.json({ 
        success: true, 
        user: {
            id: user.id,
            username: user.username,
            role: user.role
        }
    });
});

app.get('/api/users', (req, res) => {
    res.json({ 
        success: true, 
        users: users.map(u => ({
            id: u.id,
            username: u.username,
            role: u.role
        }))
    });
});

app.listen(PORT, () => {
    console.log(`\nServer running on http://localhost:${PORT}`);
});

