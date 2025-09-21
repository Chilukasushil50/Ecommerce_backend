
const AdminAuth = require('./Adminauth.controller');
const AdminUpdate = require('./AdminDetailsUpdate.controller')




module.exports ={
    AdminRegister:AdminAuth.AdminRegister,
    AdminLogin:AdminAuth.AdminLogin,
    AdminUpdate:AdminUpdate.adminDetailUpdate,
    deleteUser:require('./Adminauth.controller')
}