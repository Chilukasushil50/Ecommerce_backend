
module.exports =(sequelize,DataTypes)=>{
    const discount = sequelize.define('discount',{
        id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
        sellerId:{
        type:DataTypes.UUID,
        allowNull:false
        },

        discountType:{
            type:DataTypes.ENUM('flat','percentage'),
            defaultValue:'percentage'
        },
        value:{
            type:DataTypes.FLOAT,
            allowNull:false
        },
         startDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    endDate: {
      type: DataTypes.DATE
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }

    },{
      freezeTableName: true,
      timestamps: false // ✅ merged here
    })
    return discount
}