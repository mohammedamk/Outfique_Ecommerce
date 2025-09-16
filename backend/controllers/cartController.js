// import userModel from "../models/userModel.js";


// // add products to user cart
// const addToCart = async (req, res) => {
//     try{
//         const { userId, itemId, size } = req.body;
//         const userData = await userModel.findById(userId);
//         let cartData = await userData.cartData;
//         if(cartData[itemId]){
//             if(cartData[itemId][size]){
//                 cartData[itemId][size] += 1;
//             }
//             else{
//                 cartData[itemId][size] = 1;
//             }
//         }
//         else{
//             cartData[itemId] = {};
//             cartData[itemId][size] = 1;
//         }
//         await userModel.findByIdAndUpdate(userId, {cartData})
//         res.json({success: true, message: "Product added to cart successfully"});
//     }
//     catch(error){
//         console.log(error)
//         res.json({success: false, message: error.message});
//     }
// }


// // update user cart
// const updateCart = async (req, res) => {
//     try{
//         const { userId, itemId, size, quantity } = req.body
//         const userData = await userModel.findById(userId);
//         let cartData = await userData.cartData;

//         cartData[itemId][size] = quantity
//         await userModel.findByIdAndUpdate(userId, {cartData})
//         res.json({success: true, message: "Cart updated successfully"});
//     }
//     catch(error){
//         console.log(error)
//         res.json({success: false, message: error.message});
//     }
// }

// // get user cart
// const getUserCart = async (req, res) => {
//     try{
//         const { userId } = req.body;
//         const userData = await userModel.findById(userId);
//         let cartData = await userData.cartData;
//         res.json({success: true, message: cartData});
//     }
//     catch(error){
//         console.log(error)
//         res.json({success: false, message: error.message})
//     }
// }

// export { addToCart, updateCart, getUserCart }

import userModel from "../models/userModel.js";

// add products to user cart
const addToCart = async (req, res) => {
  try {
    const { itemId, size } = req.body;
    const userId = req.user._id; // ✅ from auth middleware

    if (!itemId || !size) {
      return res.status(400).json({ success: false, message: "Item ID and size required" });
    }

    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};

    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Product added to cart successfully", cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// update user cart
const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;
    const userId = req.user._id; // ✅ from auth middleware

    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};

    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }
    cartData[itemId][size] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Cart updated successfully", cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// get user cart
const getUserCart = async (req, res) => {
  try {
    const userId = req.user._id; // ✅ from auth middleware
    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};
    res.json({ success: true, cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
