const{subcategory,category} = require("../../../models");
const response =require('../../../responses');

const DeleteSubCategory = async(req,res)=>{
    try{
        const subcategoryId = req.params.id
        const check = await category.findOne({where:{id:subcategoryId}});
        if(!check) return response.notfoundResponse("Not such subcategory was found");
    const Details = await subcategory.destroy({where:{id:subcategoryId}});
    return response.successResponse("Deleted successfully",Details);

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {DeleteSubCategory};