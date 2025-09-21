const{subcategory} = require("../../../models");
const response = require('../../../responses')

const updateSubCategory = async(req,res)=>{
    try{
        const subcategoryId = req.params.id
        const{subCategoryName,categoryId} = req.body;
        const check = await subcategoryId.findOne({where:{id:subcategoryId}});
        if(!check) return response.notfoundResponse("Not such SubCategory was found");
        const Details = await subcategory.update({subCategoryName,categoryId},{where:{id:subcategoryId}});
        return response.successResponse("updated successfully",Details);

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {updateSubCategory};