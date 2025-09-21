const router = require("express").Router();
const notify = require('../../../controller/user/notification')

router.get("/:id",async(req,res)=>{
    const result = await notify.notify.getAllNotification(req);
    res.status(result.status).send(result);
});


module.exports = router;
