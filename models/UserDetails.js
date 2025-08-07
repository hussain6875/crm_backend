const{Sequelize,DataTypes,Model }=require( "sequelize");
const sequelize = require('../config/orm.js');


//mapping userDetails table
const userDetails=sequelize.define(
    'UserDetails' ,{
        userDetailsId:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
            allowNull:false,
            unique:true,
            field:"user_detail_id"
        },
        userId:{
            type:DataTypes.INTEGER,
            allowNull:false,
            field:"user_id",
            references:{
                model:'users',
                key:'user_id'
            },
            onDelete:'CASCADE'
        },
        phoneNumber:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"phone_number",
        },
        industryType:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"industry_type",            
        },
        country:{
            type:DataTypes.STRING,
            allowNull:false,
            field:"country"
        }
    },{
        tableName:'user_detail',
        timestamps:false
    }
)
module.exports = userDetails;
