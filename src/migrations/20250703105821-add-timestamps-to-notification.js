'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Add only if the column doesn't exist
    // Remove the line below if 'createdAt' already exists
    // await queryInterface.addColumn('Notification', 'createdAt', {
    //   type: Sequelize.DATE,
    //   allowNull: false,
    //   defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    // });

    await queryInterface.addColumn('Notification', 'updatedAt', {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    });
  },

  async down(queryInterface, Sequelize) {
    // Remove only if you added it in up()
    // await queryInterface.removeColumn('Notification', 'createdAt');
    await queryInterface.removeColumn('Notification', 'updatedAt');
  }
};
