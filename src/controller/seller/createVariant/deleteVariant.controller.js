const { variant, product } = require('../../../models');
const response = require('../../../responses');

const deleteVariant = async (req, res) => {
  try {
    const variantId = req.params.id;

    // Step 1: Check if variant exists
    const check = await variant.findOne({ 
      where: { id: variantId }, 
      include: {
        model: product,
        attributes: ['sellerId']
      }
    });

    if (!check) return response.notfoundResponse("Invalid variantId");

    // Step 2: Ensure seller owns the product
    if (check.product.sellerId !== req.user.id) {
      return response.notfoundResponse("You are not authorized to delete this variant");
    }

    // Step 3: Delete the variant
    await variant.destroy({ where: { id: variantId } });
    return response.successResponse("Variant deleted successfully");

  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { deleteVariant };
