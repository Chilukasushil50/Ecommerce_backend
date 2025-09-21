'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
      id: { type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true},
      productName: Sequelize.STRING,
      price: Sequelize.FLOAT,
      stock: Sequelize.INTEGER,
      description: Sequelize.STRING,
      discountPercent: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      image: {
  type: Sequelize.STRING,
  allowNull: true
},


      sellerId: {
        type: Sequelize.UUID,
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE'
      },
      categoryId: {
        type: Sequelize.UUID,
        references: { model: 'Categories', key: 'id' },
        onDelete: 'CASCADE'
      },
      subCategoryId: {
        type: Sequelize.UUID,
        references: { model: 'SubCategories', key: 'id' },
        onDelete: 'SET NULL'
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Products');
  }
};
