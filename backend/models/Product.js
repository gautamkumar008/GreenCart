const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        description: {
            type: String
        },

        price: {
            type: Number,
            required: true
        },

        category: {
            type: String
        },

        stock: {
            type: Number,
            default: 0
        },
        
        status: {
            type: String,
            enum: ["in_stock", "out_of_stock"],
            default: "in_stock"
        },

        image: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);