const{user,product,subcategory,role,variant,category} = require("../../../models");

const response = require('../../../responses');




const productList = async(req,res)=>{
    try{
    const Details = await user.findAll({attributes:['id','name'],
        include:[{
        model:role,
        where:{name:"seller"},
        through:{attributes:[]}
        }],
    include:[
        {
            model:product,
            attributes:['id','productName','description','image','price'],
            include:[
            {
               model:variant,
               attributes:['id','productId','size','color','additionalPrice']
            },
            {
            model: category,
            attributes:['id','categoryName']
        },{
            model:subcategory,
            attributes:['id','subCategoryName']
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
};

module.exports = {productList};