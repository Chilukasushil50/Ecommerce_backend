'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.createTable('Notification',{
      id:{
        type:Sequelize.UUID,
       defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      message:{
        type:Sequelize.STRING,
        allowNull:false
      },
      isRead:{
        type:Sequelize.BOOLEAN,
        defaultValue:false
      },
      userId:{
        type:Sequelize.UUID,
        references:{model:'Users',key:"id"},
        allowNull:true,
        onDelete:'CASCADE'
      },
      sellerId:{
        type:Sequelize.UUID,
        references:{model:'Users',key:'id'},
        allowNull:true,
        onDelete:'CASCADE'
      },
      type: {
      type: Sequelize.ENUM("order", "stock", "product"),
      defaultValue: "order",
    },
    createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      }
    })
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Notification')
    
  }
};
