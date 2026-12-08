import product from "../models/product.js"

export const postproduct=async(req,res)=>{
   let productdata=req.body
   await product.create(productdata)
   res.json({"msg":"items uploaded"})
}
export const getproduct=async(req,res)=>{
    let productdata=await product.find()
    res.json(productdata)
}
export const getproductbyid=async(req,res)=>{
    const {id}=req.params
    let productdata=await product.findById(id)
    res.json(productdata)
}
export const deleteproduct=async(req,res)=>{
    try{
        const {id}=req.params
        let productdata=await product.findByIdAndDelete(id)
        if(!productdata){
            return res.status(404).json({message:"product not founded"})
        }
        return res.status(200).json({message:"successfully deleted item",data:productdata})

    }catch(error){
        return res.status(500).json({message: "Failed to delete item",error: error.message});
    }
}


// Edit product
export const editproduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedproduct = await product.findByIdAndUpdate(
            id,
            {
                items: req.body.items,
                price: req.body.price,
                qty: req.body.qty
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedproduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            data: updatedproduct
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};