const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000"
}));

const productRoutes = require("./routes/products");
const userRoutes = require("./routes/users");

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);

app.listen(4000, () => {
  console.log("Servidor rodando na porta 4000");
});
