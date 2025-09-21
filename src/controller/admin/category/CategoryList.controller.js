const{category,subcategory} = require('../../../models');
const response = require('../../../responses');
const { Op } = require('sequelize');

const categoryList = async(req,res)=>{
    try{
        const { categoryName, subCategoryName } = req.query;

        const categoryWhere = categoryName?{categoryName:{[Op.like]:`%${categoryName}%`}}:undefined;
        const subcategoryWhere = subCategoryName?{subCategoryName:{[Op.like]:`%${subCategoryName}%`}}:undefined;
        
    
    const Details = await category.findAll({attributes:['id','categoryName'],
        where:categoryWhere,
      include:[
        {
            model:subcategory,
            attributes:['id','subcategoryName'],
            where:subcategoryWhere
        }
      ]
    });
    return response.successResponse(Details)

    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message)
    }

};

module.exports = {categoryList};