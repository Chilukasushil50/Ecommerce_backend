module.exports = (sequelize, DataTypes) => {
  const Wishlist = sequelize.define('wishlist', {
    id: {
      type: DataTypes.UUID, 
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID, 
      allowNull: false
    },
    productId: {
      type: DataTypes.UUID, 
      allowNull: false
    }
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return Wishlist;
};
