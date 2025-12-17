const express = require("express");
const fs=require("fs");
const cors=require("cors");
require("dotenv").config();

const app = express();
app.use(cors({
  origin:"https://ecom-frontend-shopsy-hpo9.vercel.app"
}));
app.use(express.json());

const createDb=require("./config/db")

createDb();

const ProductsRouter=require("./routes/products");
const CartsRouter=require("./routes/carts");
const OrdersRouter=require("./routes/orders");
const AuthRouter = require("./routes/auth"); 
const authMiddleware=require("./middlewares/authMiddleware");
const adminMiddleware=require("./middlewares/adminMiddleware")
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`)
    next();
})

app.get("/",(req,res)=>{
    res.json({message:"Hello Express"})
})

app.use("/products",ProductsRouter);
app.use("/carts",authMiddleware,CartsRouter);
app.use("/orders",OrdersRouter);
app.use("/auth", AuthRouter)

app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Profile",
    userData: req.userData,
  });
});

app.listen(process.env.PORT,()=>{
    console.log(`Server running at http://localhost:${process.env.PORT}`);

})

