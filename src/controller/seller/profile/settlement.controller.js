const{settlement} = require('../../../models');
const response = require('../../../responses');
const Details = require('../../admin/Details');


const settlements = async(req,res)=>{
    try{
const sellerId = req.params.id;
if(sellerId !== req.user.id) return response.successResponse("Use your own Id to get your settlement")
const checkSellerId = await settlement.findOne({ where: { sellerId } });

if (!checkSellerId) {
  return response.notfoundResponse("No settlement found for this seller");
}
const Details = await settlement.findOne({
      where: { sellerId },
      attributes:['id','sellerId','totalAmount','paymentMethod','status','remark','settleAt']
    });
    
    return response.successResponse(Details);
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }
}

module.exports = {settlements};