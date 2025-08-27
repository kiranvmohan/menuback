const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const router = require("./Routes/router");



const server = express();
server.use(express.json());
server.use(cors());
server.use("/api",router)





mongoose.connect("mongodb+srv://kiranmohan483:sample123@cluster1.mtz8pcg.mongodb.net/menu?retryWrites=true&w=majority&appName=Cluster1").then((res)=>{
    console.log("Mongodb connected successfully")
}).catch((error)=>{
    console.log(error)
})


const PORT = 5000;

server.listen(PORT,()=>{
    console.log(`server is running in the port ${PORT}`)
})
