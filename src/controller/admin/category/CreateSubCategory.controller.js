const{subcategory,category} = require("../../../models");
const response =require('../../../responses');


const CreateSubCategory = async(req,res)=>{
    try{
    const{subCategoryName,categoryId} = req.body;
    const check = await category.findOne({where:{id:categoryId}});
    if(!check) return response.notfoundResponse("SubCategory not found")
    const Details = await subcategory.create({subCategoryName,categoryId});
    return response.successResponse("SubCategory created successfully",Details);

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {CreateSubCategory};