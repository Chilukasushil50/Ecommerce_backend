const{wishlist,user,product} = require('../../../models');
const response =require('../../../responses');


const Wishlist = async(req,res)=>{
    try{
    const{userId,productId} = req.body;
    if(userId !== req.user.id) return response.notfoundResponse("Using own Id to Add Product not another Id")

    const userCheck = await user.findOne({where:{id:userId}});
    if(!userCheck) return response.notfoundResponse("Not user Found");

    const productCheck = await product.findOne({where:{id:productId}});
    if(!productCheck) return response.notfoundResponse("Not product Found");

    const Details = await wishlist.create({userId,productId});
    return response.successResponse(Details);
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
}

module.exports={Wishlist}