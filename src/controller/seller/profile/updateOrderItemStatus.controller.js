const { orderItem, notification, order, variant, product, cartItem } = require('../../../models');
const response = require('../../../responses');

const updateOrderItemStatus = async (req, res) => {
  try {
    const { orderItemId, newStatus } = req.body;

    
    if (!orderItemId || !newStatus) {
      return response.notfoundResponse("OrderItem ID and new status are required.");
    }

  
    const item = await orderItem.findOne({
      where: { id: orderItemId },
      include: [
        {
          model: cartItem,
          include: [
            {
              model: variant,
              include: [product]
            }
          ]
        },
        {
          model: order
        }
      ]
    });

    // return response.successResponse(item)
    if (!item) {
      return response.notfoundResponse("Invalid orderItem ID");
    }



    const sellerId = item?.dataValues.CartItem?.variant?.Product?.sellerId
    
    if (sellerId !== req.user.id) {
      return response.notfoundResponse("Unauthorized: You can only update your own product orders");
    }

    
    await item.update({ status: newStatus });

    
    const allItems = await orderItem.findAll({ where: { orderId: item.orderId } });
    const statuses = allItems.map(i => i.status);

    let orderStatus = "pending";
    if (statuses.every(s => s === "delivered")) {
      orderStatus = "delivered";
    } else if (statuses.every(s => s === "canceled")) {
      orderStatus = "canceled";
    } else if (statuses.includes("shipped")) {
      orderStatus = "shipped";
    } else if (statuses.includes("processing")) {
      orderStatus = "processing";
    }

    
    await order.update({ status: orderStatus }, { where: { id: item.orderId } });

     
    
   


await notification.create({
  userId: item?.order?.userId,
  type: "order",
  message: `Status for "${item.dataValues.CartItem.variant.Product.productName}" updated to "${newStatus}".`
});

    return response.successResponse("Order item status updated successfully");

  } catch (err) {
    console.error("Something went wrong:", err);
    return response.serverError(err.message);
  }
};

module.exports = { updateOrderItemStatus };
