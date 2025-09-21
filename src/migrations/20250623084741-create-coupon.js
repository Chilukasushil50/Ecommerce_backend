'use strict';

const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable('Coupon',{
    id:{
      type:Sequelize.UUID,
      defaultValue:Sequelize.UUIDV4,
      primaryKey:true
    },
    code:{
      type:Sequelize.STRING,
      allowNull:false,
      unique:true
    },
    discountType:{
      type:Sequelize.ENUM("flat","percentage"),
      allowNull:false
    },
    value:{
      type:Sequelize.FLOAT,
      allowNull:false
    },
    minOrderAmount:{
      type:Sequelize.FLOAT,
      defaultValue:0
    },
    maxDiscount:{
      type:Sequelize.FLOAT,
      defaultValue:0,
    },
    expiryDate:{
      type:DataTypes.DATE,
      allowNull:false
    },
    isActive:{
      type:Sequelize.BOOLEAN,
      defaultValue:true
    }
   })

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Coupon');
  }
};
