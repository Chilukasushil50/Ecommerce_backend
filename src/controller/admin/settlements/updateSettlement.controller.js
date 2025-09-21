const{settlement} = require('../../../models');
const response = require('../../../responses');

const updateSettlement =async(req,res)=>{
    try{
    const settleId = req.params.id;
    const checkSettleId = await settlement.findOne({where:{id:settleId}});
    if(!checkSettleId) return response.notfoundResponse("Invalid settlementID");

    const{sellerId,paymentMethod}= req.body;

    const checkSeller = await user.findOne({where:{id:sellerId},
    include:{
        model:role,
        where:{name:"seller"},
        attributes:['name'],
        through:{attributes:[]}
    }
});

if(!checkSeller) return  response.notfoundResponse("seller was not found");
const sellerOrderItems = await orderItem.findAll({
      where: { settlementId: null },
      include: [{
        model: cartItem,
        include: [{
          model: variant,
          include: [{ model: product }]  
        }]
      }]
    });

   const matchedItems = sellerOrderItems.filter(item => {
     return item.CartItem?.variant?.Product?.sellerId === sellerId;
   });
   
       if (matchedItems.length === 0) {
         return response.notfoundResponse("No unsettled order item found for this seller");
       }
   
const totalAmount =matchedItems.reduce((sum,item)=> sum + item.totalAmount,0);
const createdDates =  matchedItems.map(item=> new Date(item.createdAt));
const startDate = createdDates[0];
const endDate = createdDates[createdDates.length -1]
const format = (date) => `${date.getDate()} ${date.toLocaleString("default", { month: "long" })}`;
const remark = `Settled for ${matchedItems.length} order items from ${format(startDate)} to ${format(endDate)}`;
const newSettlement = await settlement.update({
    sellerId,
    paymentMethod,
    totalAmount,
    remark ,
    paidAt: new Date(),
    status:'paid'

});

await Promise.All(
  matchedItems.map(item=>{
    return item.update({settleId:newSettlement})
  })
);

return response.successResponse("settlement created",newSettlement)
    }


    
    catch(err){
        console.log("Something went wrong",err);
        return response.serverError(err.message)
    }


}

module.exports = {updateSettlement}
