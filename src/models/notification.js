// models/Notification.js
module.exports = (sequelize, DataTypes) => {
  const Notification = sequelize.define("Notification", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,  
      primaryKey: true,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true, // For user-specific notifications
    },
    sellerId: {
      type: DataTypes.UUID,
      allowNull: true, // For seller-specific notifications
    },
    type: {
      type: DataTypes.ENUM("order", "stock", "product"),
      defaultValue: "order",
    },
  }, {
      freezeTableName: true,
      // timestamps: true // ✅ merged here
    });

  return Notification;
};
