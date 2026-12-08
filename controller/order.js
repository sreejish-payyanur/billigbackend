import Order from "../models/order.js";

export const postorder = async (req, res) => {
    try {
        const orders = await Order.create(req.body);

        const populatedOrder = await Order.findById(orders._id)
            .populate("customer_id")
            .populate("order_id");

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            orders: populatedOrder
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getorder = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("customer_id")
            .populate("order_id");

        res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};