import { getAllProductsService, getProductService, createProductService, deleteProductService } from "../services/products_services.js";

//obetener todos los productos
// export const getAllProducts = async (req, res)=>{
//     const products = getAllProductsService() //aca tendría que ir un await
//     res.status(200).json(products);
// };


export async function getAllProducts(req, res) {
    const category = req.query.category;

    try{
        const products = await getAllProductsService(category);
        if(products.length > 0){
            res.send({
                message: "Productos encontrados",
                data: products
            })
        }else{
            res.status(404).send({
                message: "PRoductos no encontrados"
            })
        }
    }catch(error){
        res.status(500).send({
            message:"Error interno"
        })
    }
    
}



//obtener productos por id
export const getProductById = async(req,res)=>{
    const id = req.params.id;
    if(id){
        try{
            const product = await getProductService(id);
            if(product){
                res.send({
                    message: "Producto encontrado",
                    data: product
                })
            }else{
                res.status(404).send({
                    message :  "producto no encontrado"
                })
            }
        }catch(error)
        {
            console.log(error)
            res.status(500).send({
                message: "error interno"
            })
        }
    }else{
        res.status(404).send({
            message: "el id del producto es necesario"
        })
    }
};


export async function createProduct(req, res) {
    const product = req.body;
    if(product){
        try{
            const new_product = await createProductService(product)
            res.status(200).send({
                message: "Creación de producto exitosa",
                data : new_product
            })
        }catch(error){
            console.log(error)
            res.status(500).send({
                message: "error interno"
            })
        }
         
    }else{
         res.status(404).send({
                message: "El producto es necesario"
            })
    }
    
}

export async function deleteProduct(req, res) {
    const id = req.params.id;
    if(id){
        try{
            const id_eliminado = await deleteProductService(id);
            if(id_eliminado){
                res.send({
                    message: "Producto eliminado",
                    data: id
                })
            }else{
                res.status(404).send({
                    message :  "producto no encontrado"
                })
            }
        }catch(error)
        {
            console.log(error)
            res.status(500).send({
                message: "error interno"
            })
        }
    }else{
        res.status(404).send({
            message: "el id del producto es necesario"
        })
    }
}