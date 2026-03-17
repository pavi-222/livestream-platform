const Razorpay = require("razorpay")
const crypto = require("crypto")

const razorpay = new Razorpay({
 key_id:process.env.RAZORPAY_KEY,
 key_secret:process.env.RAZORPAY_SECRET
})

exports.createOrder = async(req,res)=>{

 const order = await razorpay.orders.create({
 amount:req.body.amount*100,
 currency:"INR"
 })

 res.json(order)
}

exports.verifyPayment = async(req,res)=>{

 const body = req.body.razorpay_order_id + "|" + req.body.razorpay_payment_id

 const expected = crypto
 .createHmac("sha256",process.env.RAZORPAY_SECRET)
 .update(body)
 .digest("hex")

 if(expected===req.body.razorpay_signature){
 res.json({status:"success"})
 }else{
 res.status(400).json({status:"failed"})
 }
}