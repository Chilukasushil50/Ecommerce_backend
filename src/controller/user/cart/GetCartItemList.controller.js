const { cartItem, cart, product, variant } = require("../../../models");
const response = require('../../../responses');

const CartItemList = async (req, res) => {
  try {
    const userId = req.user.id;  

    const Details = await cartItem.findAll({
      attributes: ['cartId', 'productId', 'price', 'variantId', 'quantity'],
      include: [
        {
          model: cart,
          attributes: ['id', 'userId'],
          where: { userId } 
        },
        {
          model: product,
          attributes: ['id', 'image', 'productName', 'description', 'price']
        },
        {
          model: variant,
          attributes: ['id', 'size', 'color', 'additionalPrice']
        }
      ]
    });

    return response.successResponse(Details);
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { CartItemList };
