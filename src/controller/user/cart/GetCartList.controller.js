const { cart, cartItem, user, product, variant } = require("../../../models");
const response = require('../../../responses');

const CartList = async (req, res) => {
  try {
    const userCheck = req.user.id;

    const Details = await cart.findAll({
      where: { userId: userCheck },
      attributes: ['id', 'userId'],
      include: [
        {
          model: user,
          attributes: ['id', 'name']
        },
        {
          model: cartItem,
          attributes: ['cartId', 'productId', 'price', 'variantId'],
          include: [
            {
              model: product,
              attributes: ['id', 'image', 'productName', 'description', 'stock']
            },
            {
              model: variant,
              attributes: ['id', 'size', 'color', 'additionalPrice']
            }
          ]
        }
      ]
    });

    return response.successResponse(Details);
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { CartList };
