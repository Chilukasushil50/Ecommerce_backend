const {
  orderItem,
  order,
  user,
  product,
  cartItem,
  cart,
  coupon,
  variant
} = require("../../../models");

const response = require("../../../responses");

const OrderItemList = async (req, res) => {
  try {
    const userId = req.params.userId;

    const Details = await orderItem.findAll({
      attributes: ['id','orderId','cartItemIds','totalPrice'],
      include: [
        {
          model: order,
          where: { userId },
          attributes: ['id', 'couponId', 'userId', 'status', 'totalAmount', 'shippingAddress'],
          include: [
            {
              model: coupon,
              attributes: ['id', 'code', 'discountType', 'value', 'minOrderAmount', 'maxDiscount']
            },
            {
              model: user,
              attributes: ['id', 'name']
            },
             
          ]
        },{
          model: cartItem,
          attributes: ['id', 'cartId', 'variantId', 'productId', 'quantity', 'price'],
          include: [
            {
              model: cart,
              attributes: ['id', 'userId']
            },
            {
              model: variant,
              attributes: ['id', 'size', 'color', 'productId', 'additionalPrice']
            },
            {
              model: product,
              attributes: ['id', 'productName', 'description', 'price', 'stock', 'image']
            }
          ]
        }
       
      ]
    });

    return response.successResponse(Details);
  } catch (err) {
    console.log("OrderItemList error:", err);
    return response.serverError(err.message);
  }
};

module.exports = { OrderItemList };
