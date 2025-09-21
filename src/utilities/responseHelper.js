module.exports ={
   success:(res,data,message ="success",status= 200)=>{
    return res.status(200).json({success:true,message,data})
   },
   error:(res,message="Internal server Error",status=500)=>{
    return res.status(status).json({success:false,message});
   },
   notfound:(res,message="Not found")=>{
    return res.status(404).json({success:false,message})
   },
   found:(res,message="found")=>{
    return res.status(200).json({success:true,message})
   },

   notMatch:(res,message="Data not matched")=>{
    return res.status(403).json({success:false,message})
   }
   

}