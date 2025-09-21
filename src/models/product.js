const{DataTypes} =require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,  
      primaryKey: true,
    },
    productName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
    
    },
  
    image: {
  type: DataTypes.STRING,
  allowNull: true
},
    sellerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    subCategoryId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },{
      timestamps: true // ✅ merged here
    });

  return Product;
};
