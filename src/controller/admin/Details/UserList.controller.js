
const{user,role} = require('../../../models');
const response = require('../../../responses');

const UserDetails = async(req,res)=>{
    try{
    const TotalUser = await user.count();

    const UserDetails = await user.findAll({attributes:['id','name','email','createdAt'],
        include:[{
            model:role,
            where:{name:"user"},
            attributes:['name'],
            through:{attributes:[]}
        }
        ]
    })

    return response.successResponse(
      "Users fetched successfully",
      { TotalUsers: TotalUser, UserDetails }
    );
    }
    catch(err){
        console.log("something went wrong",err);
        return response.serverError(err.message);
    }

};

module.exports = {UserDetails};