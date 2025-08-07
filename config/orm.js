const {Sequelize} = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME||'crm_db',
    process.env.DB_USER||'crm_user',
    process.env.DB_PASSWORD||'12345',
    {
        host: process.env.DB_HOST||'localhost',
        dialect:'postgres',
        port:process.env.DB_PORT||'5432'
}) 

module.exports = sequelize;