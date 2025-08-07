const{Sequelize,DataTypes,Model }=require( "sequelize");
const sequelize = require('../config/orm.js');
const User = sequelize.define('User',{
    userId:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        unique:true,
        allowNull:false,
        field:"user_id"
    },
    userName:{
        type:DataTypes.STRING,
        allowNull:false,
        field:"username"
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false      
    },
    password:{
        type:DataTypes.TEXT,
        allowNull:false      
    }
},{
    tableName:'users',
    timestamps: false
}
)
module.exports = User;