const { sequelize } = require(".")


module.exports =  (sequelize,DataTypes)=>{
    const settlement = sequelize.define('settlement',{
        id:{
            type:DataTypes.UUID,
            defaultValue:DataTypes.UUIDV4,
            primaryKey:true
        },
        sellerId:{
            type:DataTypes.UUID,
            allowNull:false
        },
        totalAmount:{
            type:DataTypes.FLOAT,
            allowNull:false
        },
        paymentMethod:{
            type:DataTypes.STRING,
            allowNull:false
        },
        status:{
            type:DataTypes.ENUM('pending','paid','failed'),
        
        },
        remark:{
            type:DataTypes.STRING,
            allowNull:true
        },
        settleAt:{
            type:DataTypes.DATE,
            allowNull:true
        }
    });
    return settlement;
}