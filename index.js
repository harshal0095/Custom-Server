const fs = require('fs');
const http = require('http');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.url == '/' && req.method == 'GET') {
        let home = fs.readFileSync(path.join(__dirname, 'views', 'index.html'), 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });
        res.end(home);
    }
    else if (req.url == '/about' && req.method == 'GET') {
        let about = fs.readFileSync(path.join(__dirname, 'views', 'about.html'), 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });
        res.end(about);
    }
    else if (req.url == '/contact') {
        let contact = fs.readFileSync(path.join(__dirname, 'views', 'contact.html'), 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });
        res.end(contact);
    }
    else if (req.url == '/style.css') {
        console.log('Serving style.css');
        let css = fs.readFileSync(path.join(__dirname, 'views', 'style.css'), 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'text/css'
        });
        res.end(css);
    }
    else {
        res.end('Page not found.!!');
    }
})

server.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
})