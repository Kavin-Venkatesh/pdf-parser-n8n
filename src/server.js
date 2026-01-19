import app from './app.js';
import { createServer } from 'http';

const port = process.env.PORT || 3000;

const server = createServer(app);

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.log(`Port ${port} is in use, trying next port...`);
        server.listen(port + 1);
    } else {
        throw err;
    }
});