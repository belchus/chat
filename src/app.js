import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const PORT= 4000;
app.use(express.static("src/public"));

io.on("connection",(socket)=>{
    console.log("Usuario conectado");

    socket.on("chat message", (msg)=>{
        console.log("Mensaje recibido",msg);

        io.emit("chat message", msg);
    })
    socket.on("disconnect",()=>{
        console.log("Usuario desconectado");
        });
});

httpServer.listen(PORT,()=>{
    console.log(`Server on en http://localhost:${PORT}`);
})