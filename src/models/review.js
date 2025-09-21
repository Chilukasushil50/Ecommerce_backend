const{DataTypes} = require("sequelize");


module.exports =(sequelize,DataTypes)=>{
    const Review =sequelize.define('Review',{
    id:{
        type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,  
      primaryKey: true
    } ,
    rating:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate:{
            min:1,
            max:5
        }
    },
    comment:{
        type:DataTypes.TEXT
    },
    userId:{
    type: DataTypes.UUID,
    allowNull: false
    },
    productId: {
    type: DataTypes.UUID,
    allowNull: false,
    }
    },{
      freezeTableName: true,
    //   timestamps: false // ✅ merged here
    })

    return Review;
}