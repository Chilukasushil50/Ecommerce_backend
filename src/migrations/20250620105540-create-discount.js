'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Discount',{
      id:{
        type:Sequelize.UUID,
        defaultValue:Sequelize.UUIDV4,
        primaryKey:true
      },
      sellerId:{
        type:Sequelize.UUID,
        references:{model:'Users',key:'id'},
        allowNull:false,
        onDelete:'CASCADE'
      },
      discountType:{
        type:Sequelize.ENUM('flat','percentage'),
        defaultValue:'percentage'
      },
      value:{
        type:Sequelize.FLOAT,
        allowNull:false
      },
       isActive: {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    },
    startDate: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW
    },
    endDate: {
      type: Sequelize.DATE
    },

    })
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Discount');
   
  }
};
