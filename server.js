const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

// Internal state
let aiModeActive = true; 

io.on('connection', (socket) => {
    console.log('NerveGuard Device Linked');

    // Simulated Sensor Loop
    setInterval(() => {
        // Mock data representing blood flow (VF) and Velostat pressure
        const circulationValue = Math.floor(Math.random() * (95 - 65) + 65);
        const pressureValue = Math.floor(Math.random() * 100);

        socket.emit('sensorData', { 
            value: circulationValue, 
            pressure: pressureValue,
            timestamp: new Date().toLocaleTimeString() 
        });

        // AI Logic Simulation
        if (aiModeActive && circulationValue < 70) {
            console.log("AI Alert: Low circulation detected. Activating autonomous therapy...");
            socket.emit('aiAction', { system: 'All Systems', status: 'AUTO-ACTIVE' });
        }
    }, 2000);

    socket.on('toggleAI', (data) => {
        aiModeActive = data.active;
        console.log(`AI Guardian Mode: ${aiModeActive ? 'ENABLED' : 'DISABLED'}`);
    });

    socket.on('manualCommand', (data) => {
        if (!aiModeActive) {
            console.log(`Manual Override: ${data.system} is ${data.status}`);
        }
    });
});

const PORT = process.env.PORT || 3000; // Use cloud port or 3000 for local
http.listen(PORT, () => {
    console.log(`NerveGuard Server Live on Port ${PORT}`);
});