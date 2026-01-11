const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Servir archivos estáticos (el HTML)
app.use(express.static('public'));

// Cuando un cliente se conecta
io.on('connection', (socket) => {
    console.log('Cliente conectado');

    // Escuchar cuando el cliente solicita iniciar el proceso
    socket.on('iniciarProceso', () => {
        simularProceso(socket);
    });

    socket.on('disconnect', () => {
        console.log('Cliente desconectado');
    });
});

// Función que simula un proceso de 5 pasos
function simularProceso(socket) {
    const totalPasos = 5;
    let pasoActual = 0;

    const intervalo = setInterval(() => {
        pasoActual++;
        
        // Enviar progreso al cliente
        socket.emit('progreso', {
            paso: pasoActual,
            total: totalPasos,
            mensaje: `Procesando: ${pasoActual} de ${totalPasos}`
        });

        // Cuando termina el proceso
        if (pasoActual === totalPasos) {
            clearInterval(intervalo);
            socket.emit('procesoCompleto', 'Proceso finalizado correctamente');
        }
    }, 1000); // Cada paso tarda 1 segundo
}

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});