import user from "../models/user.js"

export const postuser=async(req,res)=>{
    let userdata=req.body

    let u=await user.create(userdata)
    res.json({"msg":"user data uploaded",id:u._id})
}
export const getuser=async(req,res)=>{
    let userdata=await user.find()
    res.json(userdata)
}


export const getuserbyid=async(req,res)=>{

    const {id}=req.params

    let userdata=await user.findById(id)

    res.json(userdata)
}