const authRoutes = require("./routes/authRoutes")
require("dotenv").config()


const express = require("express")
const cors = require("cors")
const http = require("http")
const {Server} = require("socket.io")
const connectDB = require("./config/db")

const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/products",productRoutes)
app.use("/api/orders",orderRoutes)
app.use("/api/auth",authRoutes)

const server = http.createServer(app)

const io = new Server(server,{
 cors:{origin:"*"}
})

let viewers = []

io.on("connection",(socket)=>{

  console.log("User connected:", socket.id)
  
  // add viewer
  viewers.push(socket.id)
  
  // send viewer list to everyone
  io.emit("viewerList", viewers)
  
  // chat message
  socket.on("sendMessage",(msg)=>{
   io.emit("receiveMessage",msg)
  })
  
  // product popup
  socket.on("triggerProduct",(product)=>{
   io.emit("showProduct",product)
  })
  
  // when user leaves
  socket.on("disconnect",()=>{
  
  console.log("User disconnected:", socket.id)
  
  // remove viewer
  viewers = viewers.filter(id => id !== socket.id)
  
  // update viewer list
  io.emit("viewerList", viewers)
  
  })
  
  })

server.listen(5001,()=>{
 console.log("Server running on 5001")
})