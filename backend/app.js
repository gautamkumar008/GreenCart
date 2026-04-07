const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();


//  MIDDLEWARE 

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//  STATIC FILES 

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


//  ROUTES 

app.use("/api/auth", require("./routes/authRoutes"));//ahiya thi badha routs ma jase 
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));


//  TEST ROUTE 

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "GreenCart API Running"
    });
});

//  404 HANDLER 

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});


//  ERROR HANDLER 

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: err.message
    });
});


module.exports = app;