const{discount,user,role} = require('../../../models');
const response = require('../../../responses');


const createDiscount = async(req,res)=>{
    try{
    const{sellerId,discountType,value,startDate,endDate} = req.body;
    const checkSeller = await user.findOne({where:{id:sellerId},include:{model:role,where:{name:"seller"},attributes:["name"],through:{attributes:[]}}});
    if(!checkSeller) return response.notfoundResponse("Invalid Id and you dont have authorize")

    if(discountType !== 'flat' && discountType !=='percentage') return response.notfoundResponse("Invalid discountType");
    
    const newDiscount = await discount.create({sellerId,value,startDate,endDate,discountType});
    return response.successResponse("Discount created successfully",newDiscount)

    }catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }

}

module.exports ={createDiscount};
