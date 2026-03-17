const mongoose = require("mongoose")
require("dotenv").config()

const Product = require("./models/Product")

const products = [

{
name:"Wireless Headphones",
description:"Noise cancelling headphones",
price:1999,
image:"https://via.placeholder.com/150"
},

{
name:"Bluetooth Speaker",
description:"Portable speaker with deep bass",
price:1499,
image:"https://via.placeholder.com/150"
},

{
name:"Smart Watch",
description:"Fitness tracking smartwatch",
price:2499,
image:"https://via.placeholder.com/150"
},

{
name:"Gaming Mouse",
description:"RGB gaming mouse",
price:999,
image:"https://via.placeholder.com/150"
}

]

async function seed(){

await mongoose.connect("mongodb://localhost:27017/livestream")

await Product.deleteMany()

await Product.insertMany(products)

console.log("Demo products inserted")

process.exit()

}

seed()