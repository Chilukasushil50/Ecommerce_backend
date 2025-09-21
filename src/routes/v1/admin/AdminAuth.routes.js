const router = require("express").Router();
const Admin = require("../../../controller/admin/Auth");



router.post("/register", async (req, res) => {
  const result = await Admin.AdminRegister(req); 
  res.status(result.status).send(result); 
});


router.post("/login",async(req,res)=>{
const result = await Admin.AdminLogin(req);
    res.status(result.status).json(result); 
}),

router.put("/update/id",async(req,res)=>{
    const result = await Admin.AdminUpdate(req);
    res.status(result.status).send(result);
});


router.delete("/delete/:id",async(req,res)=>{
    const result = await Admin.deleteUser.deleteUser(req);
    res.status(result.status).send(result);
})

module.exports = router;
