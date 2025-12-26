# Vulnerable Auth Demo

## Deskripsi
Website vulnerable untuk testing dengan Burpsuite.

## Cara Menjalankan

```bash
npm install
npm start
```

Server: **http://localhost:5000**

## Setup Burpsuite

1. Buka Burpsuite
2. Proxy > Intercept → **ON**
3. Configure browser proxy sesuai Burpsuite (default: `127.0.0.1:8080`)

## Cara Test

1. Buka `http://localhost:5000`
2. Register dengan username & password
3. Intercept request di Burpsuite
4. Login

## Struktur

```
idor/
├── server.js                 # Backend (Port 5000)
├── package.json
└── public/
    ├── index.html
    ├── register.html
    ├── login.html
    ├── dashboard-mahasiswa.html
    ├── dashboard-admin.html
    └── style.css
```
