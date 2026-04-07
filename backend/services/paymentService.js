const Razorpay = require("razorpay");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY,
    key_secret: process.env.RAZORPAY_SECRET
});

// create order for Razorpay
const createOrder = async (amount, receipt) => {
    return await razorpay.orders.create({
        amount: amount * 100, // paisa
        currency: "INR",
        receipt
    });
};

module.exports = { createOrder };