// import express from 'express'
// import { addProduct } from '../controllers/productController.js'
// import authUser from '../middleware/auth.js'
// import { getUserCart, updateCart } from '../controllers/cartController.js'

// const cartRouter = express.Router()

// cartRouter.post('/get', authUser, getUserCart)
// cartRouter.post('/add', authUser, addProduct)
// cartRouter.post('/update', authUser, updateCart)

// export default cartRouter;

import express from 'express'
import authUser from '../middleware/auth.js'
import { getUserCart, updateCart, addToCart } from '../controllers/cartController.js'

const cartRouter = express.Router()

cartRouter.post('/get', authUser, getUserCart)
cartRouter.post('/add', authUser, addToCart)   // ✅ fixed
cartRouter.post('/update', authUser, updateCart)

export default cartRouter
