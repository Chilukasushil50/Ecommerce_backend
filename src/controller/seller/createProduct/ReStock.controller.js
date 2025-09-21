const { product } = require('../../../models');
const response = require('../../../responses');

const ReStock = async (req, res) => {
  try {
    const { stock } = req.body;
    const productId = req.params.id;

    // Validate stock input
    if (typeof stock !== 'number' || stock < 0) {
      return response.Error("Stock must be a non-negative number");
    }

    // Get product from DB
    const foundProduct = await product.findOne({ where: { id: productId } });

    if (!foundProduct) {
      return response.notfoundResponse("No such Product ID was found");
    }

    // Check seller ownership
    if (foundProduct.sellerId !== req.user.id) {
      return response.notfoundResponse("You do not have permission to change stock of another seller's product");
    }

    // Increment stock
    await foundProduct.increment('stock', { by: stock });
    await foundProduct.reload();

    return response.successResponse("Stock added successfully", {
      productId: foundProduct.id,
      updatedStock: foundProduct.stock,
    });

  } catch (err) {
    console.log("Something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { ReStock };
