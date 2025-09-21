const { user, product, category, subcategory, role } = require("../../../models");
const response = require('../../../responses');

const ProductList = async (req, res) => {
  try {
    const headerSellerId = req.user.id;

    const Details = await product.findAll({
      where: { sellerId: headerSellerId },
      attributes: ['id', 'productName', 'description', 'price', 'sellerId'],
      include: [
        {
          model: user,
          attributes: ['id', 'name'],
          include: {
            model: role,
            where: { name: 'seller' },
            attributes: ['name'],
            through: { attributes: [] }
          }
        },
        {
          model: category,
          attributes: ['id', 'categoryName'],
        },
        {
          model: subcategory,
          attributes: ['id', 'subcategoryName']
        }
      ]
    });

    return response.successResponse(Details);
  } catch (err) {
    console.log("something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { ProductList };
