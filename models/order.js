import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    customer_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    order_id: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    }]
});

const Order = mongoose.model("Order", orderSchema);

export default Order;