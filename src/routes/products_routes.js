import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById } from '../controllers/producto_controller.js';//se importa de los controladores
import { authentication } from '../middlewares/authentication.js';


const routes = express.Router();

routes.get('/products', getAllProducts);

routes.get('/products/:id', getProductById);

routes.post('/products/create', authentication,createProduct);

routes.delete('/products/:id', authentication, deleteProduct);

export default routes;