const{DataTypes} = require("sequelize")

module.exports = (sequelize,DataTypes)=>{
    const variant  = sequelize.define('variant',{
        id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,  
             primaryKey: true,
        },

        productId:{
            type:DataTypes.UUID,
            allowNull: false,

        },
        size: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false,},
        
    additionalPrice: {
    type: DataTypes.FLOAT,

    },

    discountId:{
      type:DataTypes.UUID,
      allowNull:true
    },

        finalPrice: {
  type: DataTypes.VIRTUAL,
  get() {
    const product = this.get('Product') || {};
    const productPrice = product.price || 0;
    const additionalPrice = this.get('additionalPrice') || 0;
    const discount = this.get('discount') || {};

    const base = productPrice + additionalPrice;
    const currentDate = new Date();
    const expiry = new Date(discount.endDate);

    
    if (discount && discount.discountType && expiry >= currentDate) {
    const value = discount.value || 0;

    if (discount.discountType === "percentage") {
        return (base - base * (value / 100)).toFixed(2);
    } else if (discount.discountType === "flat") {
        return (base - value).toFixed(2);
    }
    }

    // No discount or expired
    return base.toFixed(2);
}
}

    },{
      freezeTableName: true,
      timestamps: true 
    })
    return variant;
}