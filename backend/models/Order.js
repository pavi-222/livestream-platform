const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({
 user:String,
 product:String,
 payment_id:String,
 status:String
})

module.exports = mongoose.model("Order",OrderSchema)