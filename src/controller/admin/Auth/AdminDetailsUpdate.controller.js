const{user,role} = require("../../../models");
const response = require('../../../responses')
const adminDetailUpdate = async(req)=>{
    try{
    const adminId = req.params.id;
    const{name,email,password,phone,address} = req.body;
    const check = await user.findAll({where:{id:adminId},
        include:{
            model:role,
            attributes:['name'],
            through:{attributes:[]}
        }
    
    });
      const isAdmin = check?.role?.some(r=>r.name === "admin");
    if(!check || isAdmin) return response.notfoundResponse("Not such Admin Id was found and not authorize to change");
    const genSalt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password,genSalt);
        const Details = await user.update({name,email,password:hashPassword,phone,address},{where:{id:adminId}});
        response.successResponse("updated successfully",Details);
    }
    catch(err){
        console.log("Something went wrong", err);
       response.serverError(err.message);
    }
};




module.exports = {adminDetailUpdate};