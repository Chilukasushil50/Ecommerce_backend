    const router = require("express").Router();
    const Auth = require("../../../controller/user/Auth");

    router.post("/register",async(req,res)=>{
    const result = await Auth.userRegister.register(req);
    res.status(result.status).send(result);

    });


    router.post("/login",async(req,res)=>{
    const result = await Auth.userLogin.login(req);
    return res.status(result.status).send(result)
});

router.put("/update/:id", async (req, res) => {
    const result = await Auth.userUpdateDetail.UserDetailUpdate();
    return res.status(result.status).send(result);
});

router.post("/forget-password", async(req,res)=>{
    const result =await Auth.forgetPassword.forgetPassword(req);
    return res.status(result.status).send(result);
});

router.put("/Rest-password/:token",async(req,res)=>{
    const result = await Auth.ResetPassword.ResetPassword(req);
    return res.status(result.status).send(result)
});


router.put("/changePassword/:id",async(req,res)=>{
    const result = await Auth.changePassword.changePassword(req);
    return res.status(result.status).send(result);
});

module.exports = router;