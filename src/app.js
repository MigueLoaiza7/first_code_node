import express from "express";
const app = express();
const PORT = 3000;
import user from "./route/user.js"
import product from "./route/product.js";

app.use("/product", product);

app.use("/user", user);

app.get(`/`, (req, res) => {
    res.send({
        type: "get",
        status: 200,
        message: "OK"
    });
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    console.log(`http://127.0.0.1:${PORT}`); //ip version 6
    console.log(`http://[::]:${PORT}`);
})
