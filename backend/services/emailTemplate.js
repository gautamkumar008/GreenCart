const orderEmailTemplate = (name, orderId, total, status) => `
Hello ${name},
Your order placed successfully
Your order status: ${status}
Order ID: ${orderId}
Total Amount: ₹${total}

Thank you for shopping with us!
`;

module.exports = { orderEmailTemplate };