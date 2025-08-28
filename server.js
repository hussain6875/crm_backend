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
const app = express();

app.use(express.json());
app.use(cors());


const PORT = process.env.PORT || 8080;
async function DBConnect() {
  try {
    await sequelize.authenticate().then(() => {
      console.log("Database is connected succesfully");
    });
    await sequelize.sync({ alter: false });
    console.log("synced with db");
  } catch (error) {
    console.log("error occured due to :", error);
}
}

app.use("/api/deals", dealRoutes);
app.use("/api/users",userRoutes);
app.use("/tickets", ticketRoutes);
app.use("/activities", activityRoutes);
app.use('/api/leads', leadRoutes);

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
