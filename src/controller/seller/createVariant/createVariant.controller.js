const { variant, product, discount } = require('../../../models');
const response = require('../../../responses');

const makeVariant = async (req, res) => {
  try {
    const { productId, size, color, additionalPrice, discountId } = req.body;

    const checkProduct = await product.findOne({ where: { id: productId } });
    if (!checkProduct) return response.notfoundResponse("Invalid Product Id");

    const checkDiscount = await discount.findOne({ where: { id: discountId } });
    if (!checkDiscount) return response.notfoundResponse("Invalid Discount ID");

    if (
      checkDiscount.sellerId !== checkProduct.sellerId ||
      checkProduct.sellerId !== req.user.id
    ) {
      return response.notfoundResponse("You can only apply discount to your own product");
    }

    const newVariant = await variant.create({ productId, size, color, additionalPrice, discountId });

    return response.successResponse(newVariant);
  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { makeVariant };
