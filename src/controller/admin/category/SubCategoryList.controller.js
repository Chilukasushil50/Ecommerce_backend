const{subcategory,category} = require("../../../models");
const response = require('../../../responses')

const SubCategoryList = async(req)=>{
    try{
        
    const Details = await subcategory.findAll({attributes:['id','subCategoryName'],
    include:[
        {
          model:category,
          attributes:['id','categoryName']
        }
    ]
     
    });
    return response.successResponse(Details);

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }
};

module.exports = {SubCategoryList};