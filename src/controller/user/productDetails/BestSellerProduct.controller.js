const { product, orderItem, cartItem, sequelize } = require('../../../models');
const response = require('../../../responses');

const BestSeller = async (req, res) => {
  try {
    const bestSeller = await orderItem.findAll({
      attributes: [
        'cartItemIds',
        [sequelize.fn('SUM', sequelize.col('quantity')), 'totalSold']
      ],
      group: ['cartItemIds', 'CartItem.id', 'CartItem->Product.id'],
      order: [[sequelize.literal('totalSold'), 'DESC']],
      limit: 5,
      include: [
        {
          model: cartItem,
          attributes: ['id', 'productId'],
          include: [
            {
              model: product,
              attributes: ['id', 'productName', 'description', 'price', 'stock']
            }
          ]
        }
      ]
    });

    return response.successResponse(bestSeller);
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { BestSeller };
