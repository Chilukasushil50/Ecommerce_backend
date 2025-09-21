const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const coupon = sequelize.define(
    "coupon",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      discountType: {
        type: DataTypes.ENUM("flat", "percentage"),
        allowNull: false
      },
      value: {
        type: DataTypes.FLOAT,
        allowNull: false
      },
      minOrderAmount: {
        type: DataTypes.FLOAT,
        defaultValue: 0
      },
      maxDiscount: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
        comment: "Only applies if discountType is percentage"
      },
      expiryDate: {
        type: DataTypes.DATE,
        allowNull: false
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      freezeTableName: true,
      timestamps: false // ✅ merged here
    }
  );

  return coupon;
};
