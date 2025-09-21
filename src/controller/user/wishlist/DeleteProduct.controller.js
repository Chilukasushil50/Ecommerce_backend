const { wishlist } = require('../../../models');
const response = require('../../../responses');

const DeleteWishListItem = async (req, res) => {
  try {
    const wishlistId = req.params.id;

    const check = await wishlist.findOne({ where: { id: wishlistId } });

    if (!check) {
      return response.notfoundResponse("No such wishlist item found");
    }

    if (check.userId !== req.user.id) {
      return response.notfoundResponse("You are not authorized to delete this wishlist item");
    }

    await wishlist.destroy({ where: { id: wishlistId } });

    return response.successResponse(null, "Wishlist item deleted successfully");
  } catch (err) {
    console.log("Something went wrong:", err);
    return response.serverError(err.message);
  }
};

module.exports = { DeleteWishListItem };
