const{product} = require("../../../models");
const response = require('../../../responses')

const DeleteProduct = async(req,res)=>{
    try{
        const productId = req.params.id;
    const check = await product.findOne({where:{id:productId}});
    if(!check) return response.notfoundResponse("Not such Product was Found");
     if (check.sellerId !== req.user.id) {
          return response.notfoundResponse("You cannot delete another seller's discount");
        }
    const Details = await product.destroy({where:{id:productId}});
    return response.successResponse("Product Deleted successfully",Details);
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {DeleteProduct};