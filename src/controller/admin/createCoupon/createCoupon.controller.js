    const{coupon} = require("../../../models");
    const response = require('../../../responses');


    const createCoupon = async(req,res)=>{
        try{
        const{code, discountType,value, minOrderAmount, maxDiscount, expiryDate} = req.body;
        if(discountType !== 'flat'|| discountType !== 'percentage') response.notfoundResponse("Invalid discountType");
        const newCoupon = await coupon.create({code, discountType,value, minOrderAmount, maxDiscount, expiryDate});
        return response.successResponse("coupon created successfully",newCoupon);
        }
        catch(err){
            console.log("Something went wrong",err);
            return response.serverError(err.message)
        }

    }

    module.exports ={createCoupon}