const sellerRegister = require('./sellerAuth.controller');
const sellerLogin = require('./sellerAuth.controller');
const sellerUpdate = require('./updateSellerDetails.controller')
module.exports={
    sellerRegister:sellerRegister.register,
    sellerLogin:sellerLogin.login,
    updateDetails:sellerUpdate.sellerDetailUpdate
    
}