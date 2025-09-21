const{category} = require("../../../models");
const response = require('../../../responses');

const deleteCategory = async(req,res)=>{
    try{
        const categoryId = req.params.id;
        const check = await category.findOne({where:{id:categoryId}});
        if(!check) return response.notfoundResponse("Not such CarteGoryId was found")
    
    const Details = await category.destroy({where:{id:categoryId}});
    return response.successResponse("Deleted successfully",Details)

    }
    catch(err){
         console.log("something went wrong",err);
         return response.serverError(err.message);
    }

};

module.exports = {deleteCategory};