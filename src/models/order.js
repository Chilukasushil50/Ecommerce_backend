
const{DataTypes} = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,  
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending',
    },
    couponId:{
      type:DataTypes.UUID,
      allowNull:true
    },
    totalAmount:{
      type: DataTypes.FLOAT,
      allowNull: false,
    },
   
    
    shippingAddress: {
      type: DataTypes.STRING,
    },
    status: {
  type: DataTypes.ENUM(
    "pending",      
    "in_progress",  
    "partially_shipped", 
    "shipped",     
    "delivered",   
    "cancelled",   
    "completed",    
    "refunded"     
  ),
  defaultValue: "pending"
}
  });

  return Order;
};
