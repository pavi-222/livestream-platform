const express = require("express")
const router = express.Router()
const controller = require("../controllers/orderController")

router.post("/create-order",controller.createOrder)
router.post("/verify-payment",controller.verifyPayment)

module.exports = router