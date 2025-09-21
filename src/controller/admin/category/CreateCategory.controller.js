const{category} = require("../../../models");
const response = require('../../../responses');

const CreateCategory = async(req,res)=>{
    try{
    const{categoryName} = req.body;
    const check = await category.findOne({where:{categoryName}});
    if(check) return response.notfoundResponse("category already exists ")
    const Details = await category.create({categoryName});
    return response.successResponse("category created successfully",Details);

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

};

module.exports = {CreateCategory};