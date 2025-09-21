const{coupon} = require("../../../models");
const response = require("../../../responses");

const deleteCoupon = async(req,res)=>{
    try{
    const couponId = req.params.id;
    const checkCoupon = await coupon.findOne({where:{id:couponId}});
    if(!checkCoupon) return response.notfoundResponse("Invalid coupon Id");
    const deleteCoupon = await coupon.destroy({where:{id:checkCoupon}});
    return response.successResponse("coupon deleted successfully");
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

}
module.exports = {deleteCoupon}