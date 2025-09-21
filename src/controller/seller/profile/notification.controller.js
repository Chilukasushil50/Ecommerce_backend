const{notification} = require('../../../models');
const response = require('../../../responses');

const getAllSellerNotification = async(req,res)=>{
    try{
    const sellerId = req.params.id;
    if(sellerId !== req.user.id) return response.notfoundResponse("Use own Id to get your Data")
    const Details = await notification.findAll({where:{sellerId},
    order: [["createdAt", "DESC"]]
})
     return response.successResponse(Details);
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

}

module.exports = {getAllSellerNotification};