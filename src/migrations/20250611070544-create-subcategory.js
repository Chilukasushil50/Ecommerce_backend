'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('SubCategories', {
      id: { type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true },
      subCategoryName: { type: Sequelize.STRING, allowNull: false },
      categoryId: {
        type: Sequelize.UUID,
        references: { model: 'Categories', key: 'id' },
        onDelete: 'CASCADE'
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('SubCategories');
  }
};
