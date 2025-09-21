const{user,product,category,subcategory,review,role} = require("../../../models");
const response = require('../../../responses');

const SellerProductDetails = async(req,res)=>{

    try{
    const sellerId = req.params.id;
    const sellerCheck = await user.findOne({
      where: { id: sellerId },
      include: {
        model: role,
        where: { name: 'seller' },
        through: { attributes: [] },
      },
    });

    if (!sellerCheck) {
      return response.notfoundResponse("No such seller found or user is not a seller");
    }
    const Details = await user.findOne({where:{id:sellerId},attributes:['id','name'],
    include:[
        {
            model:product,
            attributes:['id','productName','description','price'],
            include:[
            {
                model:review,
                attributes:['id','rating','comment'],
                include:[
                    {
                        model:user,
                        attributes:['id','name']
                    }
                ]
            },
             {
                model:category,
                attributes:['id','categoryName'],
             },
             {
                model:subcategory,
                attributes:['id','subcategoryName']
             }


            ],
            
        }
        
    ]
    
    })
    return response.successResponse(Details);
}
catch(err){
    console.log("something went wrong",err);
    return response.serverError(err.message);
}
};

module.exports = {SellerProductDetails };