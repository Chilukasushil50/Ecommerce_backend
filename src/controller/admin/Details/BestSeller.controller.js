const { orderItem, cartItem, variant, product, user, sequelize } = require('../../../models');
const response = require('../../../responses');

const getBestSeller = async (req, res) => {
  try {
    const bestseller = await orderItem.findAll({
      attributes: [
        [sequelize.fn("SUM", sequelize.col("CartItem.quantity")), "totalSold"]
      ],
      include: [
        {
          model: cartItem,
          attributes: [],
          include: [
            {
              model: variant,
              attributes: [],
              include: [
                {
                  model: product,
                  attributes: ['id', 'productName', 'image', 'sellerId'],
                  include: [
                    {
                      model: user,
                      attributes: ['name']
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      group: [
        'CartItem.variant.Product.id',
        'CartItem.variant.Product.productName',
        'CartItem.variant.Product.image',
        'CartItem.variant.Product.sellerId',
        'CartItem.variant.Product.User.name'
      ],
      order: [[sequelize.literal("totalSold"), "DESC"]],
      limit: 5,
      raw: true,
      nest: true
    });

    
    const result = bestseller.map(item => ({
      productId: item.CartItem.variant.Product.id,
      productName: item.CartItem.variant.Product.productName,
      image: item.CartItem.variant.Product.image,
      sellerId: item.CartItem.variant.Product.sellerId,
      sellerName: item.CartItem.variant.Product.User.name,
      totalSold: item.totalSold
    }));

    return response.successResponse(result);
  } catch (err) {
    console.log("Something went wrong in best seller:", err);
    return response.serverError(err.message);
  }
};

module.exports = { getBestSeller };
