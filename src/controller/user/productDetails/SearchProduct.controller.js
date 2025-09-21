const { product } = require('../../../models');
const response = require('../../../responses');
const { Op, fn, col, where } = require("sequelize");

const SearchProduct = async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || keyword.trim() === "") {
      return response.notfound(res, "keyword is required");
    }

    const Details = await product.findAll({
      where: {
        [Op.or]: [
          where(fn("LOWER", col("productName")), "LIKE", `%${keyword.toLowerCase()}%`),
          where(fn("LOWER", col("description")), "LIKE", `%${keyword.toLowerCase()}%`)
        ]
      },
      attributes: ['id', 'productName', 'price', 'description', 'stock', 'image']
    });

    return response.successResponse(Details);
  } catch (err) {
    console.log("something went wrong", err);
    return response.serverError(err.message);
  }
};

module.exports = { SearchProduct };
