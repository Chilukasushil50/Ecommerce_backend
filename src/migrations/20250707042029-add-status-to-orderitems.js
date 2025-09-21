'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('OrderItems', 'status', {
      type: Sequelize.ENUM(   "pending",     
    "processing",  
    "shipped",     
    "delivered",   
    "cancelled",   
    "returned",    
    "refunded"),
      defaultValue: 'pending',
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('OrderItems', 'status');
  }
};
