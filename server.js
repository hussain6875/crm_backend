const dotenv = require("dotenv");
const express = require("express");
const sequelize = require("./config/orm");
const dealRoutes = require("./routes/deals/dealRoutes");
const userRoutes = require("./routes/deals/userRoutes");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors()); // <- ENABLES CORS FOR ALL ORIGINS

const PORT = 8080;
async function DBConnect() {
  try {
    await sequelize.authenticate().then(() => {
      console.log("Database is connected succesfully");
    });
  } catch (error) {
    console.log("error occured due to :", error);
  }
}

app.use(
  cors({
    origin: "http://localhost:3000", // Only allow frontend origin
    credentials: true,
  })
);
app.use("/api", dealRoutes);
app.use("/api",userRoutes);

app.listen(PORT, () => {
  console.log("Listening on PORT:", PORT);
});
DBConnect();
