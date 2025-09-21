'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Review',{
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      rating:{
        type:Sequelize.INTEGER,
        allowNull:false,
        validate:{
          min:1,
          max:5
        }
      },
      comment:{
        type:Sequelize.TEXT,
        allowNull:false
      },
      userId:{
        type:Sequelize.UUID,
        allowNull:false,
        references:{
          model:'Users',
          key:'id'
        },
        onDelete:'CASCADE'
      },
      productId:{
        type:Sequelize.UUID,
        allowNull:false,
        references:{
          model:'Products',
          key:'id'
        },
        onDelete:'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      }

      
    });
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Reviews');
    
  }
};
