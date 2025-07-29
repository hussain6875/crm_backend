const dotenv = require('dotenv');
const express = require("express");
const sequelize = require('./config/orm');
const dealRoutes = require('./routes/dealRoutes')
const app= express();
app.use(express.json());

const PORT=8080;
async function DBConnect(){
try{
await sequelize.authenticate().then(()=>{
console.log("Database is connected succesfully");
})
}
catch(error){
    console.log("erroroccured due to :",error);
}
}

app.use('/api',dealRoutes);



app.listen(PORT,()=>{
    console.log("Listening on PORT:",PORT);
})
DBConnect();
