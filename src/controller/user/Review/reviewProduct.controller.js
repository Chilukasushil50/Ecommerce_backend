const{review,user,product} = require('../../../models');
const response = require('../../../responses');

const GiveReview = async(req,res)=>{
    try{

    const{userId,productId,rating,comment} = req.body;
    // if(userId !== req.user.id) return response.notfoundResponse("Use own Id to review ")
    const userCheck = await user.findOne({where:{id:userId}});
    if(!userCheck) return response.notfoundResponse("Not user found");

    const productCheck = await product.findOne({where:{id:productId}});
    if(!productCheck) return response.notfoundResponse("Not product found");

    const Details = await review.create({userId,productId,rating,comment});
    return response.successResponse(Details);

    }catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

};

module.exports ={GiveReview};