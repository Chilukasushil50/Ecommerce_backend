const { settlement, user, role, orderItem, cartItem, variant, product } = require('../../../models');
const response = require('../../../responses');

const createSettlements = async (req, res) => {
  try {
    const { sellerId, paymentMethod } = req.body;


    const checkSeller = await user.findOne({
      where: { id: sellerId },
      include: {
        model: role,
        where: { name: "seller" },
        attributes: ['name'],
        through: { attributes: [] }
      }
    });

    if (!checkSeller) {
      return response.notfoundResponse("Seller was not found");
    }

    
    const sellerOrderItems = await orderItem.findAll({
      where: { settlementId: null },
      include: [
        {
          model: cartItem,
          include: [
            {
              model: variant,
              include: [product]
            }
          ]
        }
      ]
    });
     
const matchedItems = sellerOrderItems.filter(item => {
  return item.CartItem?.variant?.Product?.sellerId === sellerId;
});

    if (matchedItems.length === 0) {
      return response.notfoundResponse("No unsettled order item found for this seller");
    }

    const totalAmount = matchedItems.reduce((sum, item) => sum + (item.totalPrice || 0), 0);

    // 5. ✅ Determine settlement period (createdAt range)
    const createdDates = matchedItems
      .map(item => item.createdAt)
      .filter(date => date instanceof Date && !isNaN(date));

    if (createdDates.length === 0) {
      return response.serverError("Cannot determine settlement period: Missing valid createdAt dates.");
    }

    createdDates.sort((a, b) => a - b);
    const startDate = createdDates[0];
    const endDate = createdDates[createdDates.length - 1];

    const format = (date) =>
      `${date.getDate()} ${date.toLocaleString("default", { month: "long" })}`;

    const remark = `Settled for ${matchedItems.length} order items from ${format(startDate)} to ${format(endDate)}`;

   
    const newSettlement = await settlement.create({
      sellerId,
      paymentMethod,
      totalAmount,
      remark,
      settleAt: new Date(),
      status: 'paid'
    });

  
    await Promise.all(
      matchedItems.map(item => {
        return item.update({ settlementId: newSettlement.id });
      })
    );

    return response.successResponse("Settlement created", newSettlement);

  } catch (err) {
    console.error("Something went wrong in settlement creation:", err);
    return response.serverError(err.message);
  }
};

module.exports = { createSettlements };
