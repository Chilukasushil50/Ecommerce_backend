const{order, orderItem,user,product,coupon,variant,cartItem} = require("../../../models");

const response = require('../../../responses');
const OrderList = async(req,res)=>{
    try{
        const userId = req.user.id
       
    const Details = await order.findAll({where:{userId},attributes:['id','couponId','userId','totalAmount','shippingAddress','status'],
       
    include:[
        {
            model:user,
            attributes:['id','name']

        },
        {
        model:coupon,
        attributes:['id','code','discountType','value','minOrderAmount','maxDiscount']
        },
        {
            model:orderItem,
            attributes:['id','orderId','cartItemIds','totalPrice'],
            include:[
                {
                    model:cartItem,
                    attributes:['id','productId','variantId','quantity','price'],
                    include:[
                        {
                            model:variant,
                            attributes:['id','size','color','productId','additionalPrice','discountId'],
                            include:[
                                {
                                    model:product,
                                    attributes:['id','productName','description','image','price','stock',]
                                }
                            ]
                        }
                    ]
                },

            ]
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


module.exports = {OrderList};