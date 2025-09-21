const{wishlist,product} = require('../../../models');

const response = require('../../../responses');

const wishlistDetails =async(req,res)=>{
    try{
        const headerUser = req.user.id;
    const Details = await wishlist.findAll({where:{userId:headerUser},attributes:['id','userId','productId'],
        include:[
            {
                model:product,
                attributes:['id','productName','description','price']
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

module.exports= {wishlistDetails}