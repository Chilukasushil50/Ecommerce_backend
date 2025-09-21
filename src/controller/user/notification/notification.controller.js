const{notification} = require('../../../models');
const response  = require('../../../responses');

const getAllNotification = async(req,res)=>{
    try{
    const userId = req.params.id;
    const Details = await notification.findAll({where:{userId:userId},isRead:"true"});
    return response.successResponse(Details);
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
}
module.exports ={getAllNotification}