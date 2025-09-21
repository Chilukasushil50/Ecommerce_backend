const {
  product,
  category,
  subcategory,
  variant,
  discount,
  
} = require("../../../models");
const response = require("../../../responses");

const GetProductList = async (req, res) => {
  try {
    const products = await product.findAll({
      attributes: [
        "id",
        "image",
        "productName",
        "price",
        "stock",
        "description",
      ],
      include: [
        {
          model: variant,
          attributes: ["id", "size", "color", "additionalPrice"],
          include: [
            {
              model: discount,
              attributes: ["id", "discountType", "value"],
            },
          ],
        },
        {
          model: category,
          attributes: ["id", "categoryName"],
        },
        {
          model: subcategory,
          attributes: ["id", "subCategoryName"],
        },
        
      ],
    });

    return response.successResponse(products);
  } catch (err) {
    console.error("Something went wrong:", err);
    return response.serverError(err.message);
  }
};

module.exports = { GetProductList };
