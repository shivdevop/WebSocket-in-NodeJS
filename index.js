import express from 'express'
import http from 'http'
import path from 'path'
import {Server} from "socket.io"


const app=express()
const server=http.createServer(app)
const io=new Server(server)

//Socket.io connection 
io.on("connection",(socket)=>{
    console.log("A user connected",socket.id)
    socket.on('user-message',(message)=>{   
        console.log("new user message received",message)
        io.emit("server-emitted-message",message)
    })
})
//sockets are basically users/clients that are connected to the server
//when a user connects to the server, a new socket is created
//when a user sends a message, the message is broadcast to all other connected users
//when a user disconnects from the server, the socket is destroyed
//when a user reconnects to the server, a new socket is created
//when a user disconnects from the server, the socket is destroyed

app.use(express.static(path.resolve('public')))

app.get("/",(req,res)=>{
    res.sendFile("./public/index.html")
})

server.listen(8000,()=>{
    console.log('Server is running on port 8000')
})