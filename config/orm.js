

// const {Sequelize} = require('sequelize');
// require('dotenv').config();
// const sequelize = new Sequelize(
//     process.env.DB_NAME||'crmdb',
//     process.env.DB_USER||'crmdb_user',
//     process.env.DB_PASSWORD||'crmdb_admin',
//     {
//         host: process.env.DB_HOST||'localhost',
//         dialect:'postgres',
//         port:process.env.DB_PORT||'5432'
// }) 



// module.exports = sequelize;

// import { Sequelize } from 'sequelize';
// import dotenv from 'dotenv';

const {Sequelize} = require('sequelize');
require('dotenv').config();


const sequelize = new Sequelize(
  process.env.DB_NAME || 'crmdb',
  process.env.DB_USER || 'crmdb_user',
  process.env.DB_PASSWORD || 'crmdb_admin',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    port: process.env.DB_PORT || 5432,
  }
);
module.exports = sequelize;