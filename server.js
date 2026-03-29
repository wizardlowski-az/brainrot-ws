const WebSocket = require('ws');

const PORT = process.env.PORT || 10000;
const server = new WebSocket.Server({ port: PORT });

console.log(`✅ Brainrot WebSocket running on port ${PORT}`);

let clients = [];

server.on('connection', (ws) => {
    console.log('📡 Client connected!');
    clients.push(ws);
    
    ws.on('message', (message) => {
        const data = message.toString();
        console.log('📨 Received:', data);
        
        clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data);
            }
        });
    });
    
    ws.on('close', () => {
        console.log('❌ Client disconnected');
        clients = clients.filter(client => client !== ws);
    });
});

console.log('Waiting for connections...');
