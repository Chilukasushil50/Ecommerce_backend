'use strict';


module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Orders', {
      id: { type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true },
      userId: {
        type: Sequelize.UUID,
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE'
      },
      couponId:{
        type:Sequelize.UUID,
        references:{model:'Coupon',key:'id'},
        onDelete: 'CASCADE'
      },
      status: { type: Sequelize.STRING, defaultValue: 'pending' },
      totalAmount: Sequelize.FLOAT,
      shippingAddress: Sequelize.STRING,
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Orders');
  }
};
