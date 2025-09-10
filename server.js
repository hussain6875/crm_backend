const dotenv = require("dotenv");
const express = require("express");
const sequelize = require("./config/orm");
const dealRoutes = require("./routes/deals/dealRoutes");
const userRoutes = require("./routes/users/userRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const errorHandler = require("./middleware/errorHandler");
const activityRoutes = require("./routes/activitiesRoutes");
const leadRoutes = require('./routes/leadRoutes');
const cors = require("cors");
const fileRoutes = require("./routes/fileRoutes");
const app = express();

// Import File model to ensure table is created
require('./models/Files');

app.use(express.json());

const PORT = process.env.PORT || 8080;

async function DBConnect() {
  try {
    await sequelize.authenticate();
    console.log("Database is connected succesfully");
    // Sync all models: create tables if they do not exist
    await sequelize.sync({ alter: false }); // set to true if you want to auto-update columns
    console.log("All models were synchronized successfully.");
  } catch (error) {
    console.log("error occured due to :", error);
  }
}

app.use("/uploads", express.static("uploads"));
app.use(
  cors({
    origin: "http://localhost:3000", // Only allow frontend origin
    credentials: true,
  })
);
app.use("/api/deals", dealRoutes);
app.use("/api/users",userRoutes);
app.use("/tickets", ticketRoutes);
app.use("/activities", activityRoutes);
app.use('/api/leads', leadRoutes);
app.use("/files", fileRoutes);

app.use((req, res, next) => {
  const error = new Error("Route Not Found");
  error.status = 404;
  next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log("Listening on PORT:", PORT);
});
DBConnect();
