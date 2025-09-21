'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove column
    await queryInterface.removeColumn('Products', 'discountPercent');
  },

  async down(queryInterface, Sequelize) {
    // Optional: add it back for rollback
    await queryInterface.addColumn('Products', 'discountPercent', {
      type: Sequelize.FLOAT,
      allowNull: true // Or false, depending on your previous setting
    });
  }
};
