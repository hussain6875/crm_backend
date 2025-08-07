const {DataTypes} = require('sequelize');
const sequelize = require('../config/orm.js');


const Deal = sequelize.define('Deal', {
  dealId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    field: 'deal_id',
    allowNull:false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  stage: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
  closeDate: {
    type: DataTypes.DATEONLY,
    field: 'close_date'
  },
  priority: {
    type: DataTypes.STRING(20),
  },
  dealOwner: {
    type: DataTypes.INTEGER,
    field: 'deal_owner',
    references:{
                model:'users',
                key:'user_id'
            },
            onDelete:'CASCADE'
  },
  companyId: {
    type: DataTypes.INTEGER,
    field: 'company_id',
    references:{
        model:'companies',
        key:'company_id'
    }
  },
  leadId: {
    type: DataTypes.INTEGER,
    field: 'lead_id',
    allowNull:true,
    references:{
        model:'leads',
        key:'lead_id'
    }
  }
}, {
  tableName: 'deals',
  timestamps: false
});
module.exports=Deal;

// import { DataTypes } from 'sequelize';
// import sequelize from '../config/orm.js';

// const Deal = sequelize.define('Deal', {
//   dealId: {
//     type: DataTypes.INTEGER,
//     autoIncrement: true,
//     primaryKey: true,
//     field: 'deal_id',
//     allowNull: false,
//   },
//   name: {
//     type: DataTypes.STRING(100),
//     allowNull: false,
//   },
//   stage: {
//     type: DataTypes.STRING(50),
//     allowNull: false,
//   },
//   amount: {
//     type: DataTypes.DECIMAL,
//     allowNull: false,
//   },
//   closeDate: {
//     type: DataTypes.DATEONLY,
//     field: 'close_date',
//   },
//   priority: {
//     type: DataTypes.STRING(20),
//   },
//   dealOwner: {
//     type: DataTypes.INTEGER,
//     field: 'deal_owner',
//     references: {
//       model: 'users',
//       key: 'user_id',
//     },
//     onDelete: 'CASCADE',
//   },
//   companyId: {
//     type: DataTypes.INTEGER,
//     field: 'company_id',
//     references: {
//       model: 'companies',
//       key: 'company_id',
//     },
//   },
//   leadId: {
//     type: DataTypes.INTEGER,
//     field: 'lead_id',
//     allowNull: true,
//     references: {
//       model: 'leads',
//       key: 'lead_id',
//     },
//   },
// }, {
//   tableName: 'deals',
//   timestamps: false,
// });

// export default Deal;
