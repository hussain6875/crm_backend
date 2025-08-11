const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/orm");
const dealRoutes = require("./routes/dealRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const errorHandler = require("./middleware/errorHandler");
const activityRoutes = require("./routes/activitiesRoutes");
const app = express();
app.use(express.json());
app.use(cors());

const PORT = 8080;
async function DBConnect() {
  try {
    await sequelize.authenticate().then(() => {
      console.log("Database is connected succesfully");
    });
    await sequelize.sync();
    console.log("synced with DB");
  } catch (error) {
    console.log("erroroccured due to :", error);
  }
}

app.use("/api", dealRoutes);
app.use("/tickets", ticketRoutes);
app.use("/activities", activityRoutes);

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
