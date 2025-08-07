const express = require("express");
const sequelize = require('./config/orm');
const leadRoutes = require('./routes/leadRoutes');
const PORT=8080;


const app= express();
const cors = require("cors");

app.use(express.json());
app.use(cors());


app.use('/api/leads', leadRoutes);

async function DBConnect(){
try{
await sequelize.authenticate().then(()=>{
console.log("Database is connected succesfully");
})
await sequelize.sync()
console.log("synced with db");
}
catch(error){
    console.log("111  erroroccured due to :",error);
}
}

app.listen(PORT,()=>{
    console.log(` server: http://localhost:${PORT}`);
})
DBConnect();
