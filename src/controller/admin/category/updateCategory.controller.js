
const{category} = require("../../../models");
const response = require("../../../responses")

const updateCategory = async(req,res)=>{
    try{
    const categoryId = req.params.id
    const{categoryName} = req.body;
    const check = await category.findOne({where:{id:categoryId}});
    if(!check) return response.notfoundResponse("category Id not found")
    const Details = await category.update({categoryName},{where:{id:categoryId}});
    return response.successResponse("updated successfully",Details);
    

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

};

module.exports = {updateCategory};