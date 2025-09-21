const{product,category,subcategory} = require('../../../models');
const response = require('../../../responses');

const categoryList= async(req,res)=>{
    try{
        const { categoryName, subCategoryName } = req.query;

        const categoryWhere = categoryName?{categoryName:{[op.like]:`%${categoryName}%`}}:undefined;
        const subcategoryWhere = subCategoryName?{subCategoryName:{[op.like]:`%${subCategoryName}%`}}:undefined;
        
    const Details = await category.findAll({attributes:['id','categoryName'],where:categoryWhere,
        include:[
            {
                model:subcategory,
                attributes:['id','subCategoryName'],
                where:subcategoryWhere,
                include:[
                    {
                        model:product,
                        attributes:['id','productName','description','price']
                    }
                ]
            }

        ]
    })
    return response.successResponse(Details);
    }
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message);
    }

}


module.exports ={categoryList}