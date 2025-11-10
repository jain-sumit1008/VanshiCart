import Order from '../models/Order.js';
import Product from '../models/Product.js';

// Place Order COD : /api/orders/cod

export const placeOrderCOD = async (req, res) => {
    try {
        const { userId, items, address } = req.body;
        
        // 🐛 FIX 1: Corrected Validation Logic
        if (!address || items.length === 0 ) { 
            return res.json({ message: 'Invalid data provided or cart is empty' });
        }
        
        // 🛑 FIX 2: Correct Asynchronous Amount Calculation using Promise.all
        // 1. Get an array of promises, where each promise resolves to (product price * quantity)
        const itemCostsPromises = items.map(async (item) => {
            const product = await Product.findById(item.product);
            
            if (!product) {
        throw new Error(`Product with ID ${item.product} not found.`); 
    }
    
    // 💡 FIX HERE: Change 'offeredPrice' to 'offerPrice' 
    if (typeof product.offerPrice !== 'number' || product.offerPrice <= 0) {
        throw new Error(`Invalid or missing price (offerPrice) for product ID ${item.product}.`); 
    }
    
    // 💡 FIX HERE: Use the correct field name 'offerPrice'
    return product.offerPrice * item.quantity; 
});

        // 2. Wait for all product subtotals to be calculated concurrently
        const subtotals = await Promise.all(itemCostsPromises);

        // 3. Synchronously sum the subtotals to get the base amount
        let amount = subtotals.reduce((acc, subtotal) => acc + subtotal, 0);

        // Add tax charges (2%)
        amount += Math.floor(amount * 0.02);
        
        await Order.create({
            userId,
            items,
            amount,
            address,
            // ❌ FIX 3: Corrected field name from 'paymentType' to 'payment' 
            payment: "COD", 
        });
        
        // Make sure to remove cart items here if you are not doing it in the frontend after success!
        // (Assuming you have a Cart model/service)
        
        return res.json({ success : true, message: 'Order placed successfully' });
    } catch (error) {
        console.error("Error placing order:", error.message); // Log the specific error for debugging
        return res.json({ success: false, message: 'Error placing order' });
    }
}

// Get Orders by User Id : /api/orders/user

export const getOrderUserId = async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await Order.find({ 
            userId,
            $or : [{payment : 'COD'}, {isPaid : true}] 
        }).populate('items.product address').sort({ createdAt: -1 });
        return res.json({ success: true, orders });
    } catch (error) {
        return res.json({ success: false, message: 'Error fetching orders' });
    }

};

// Get All Orders (for Seller/Admin) : /api/orders/seller

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({ 
            $or : [{payment: 'COD'}, {isPaid : true}] 
        }).populate('items.product address').sort({ createdAt: -1 });
        return res.json({ success: true, orders });
    } catch (error) {
        return res.json({ success: false, message: 'Error fetching orders' });
    }
};