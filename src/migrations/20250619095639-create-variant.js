'use strict';


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Variant',{
      id:{
        type:Sequelize.UUID,
       defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      size:{
        type:Sequelize.STRING,
        allowNull:false
      },

      color:{
        type:Sequelize.STRING,
        allowNull:false
      },
      additionalPrice: {
      type: Sequelize.FLOAT,
      allowNull: false,
      
    },
      productId:{
        type:Sequelize.UUID,
        references:{model:'Products',key:'id'},
        allowNull:false,
        onDelete: 'CASCADE'
      },
      discountId:{
         type:Sequelize.UUID,
         allowNull:true
      },
      createdAt: {
        type: Sequelize.DATE,
         allowNull: false,
      }

    })
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint('cartitems', 'cartitems_ibfk_3');
    await queryInterface.dropTable('Variant');
    
  }
};
