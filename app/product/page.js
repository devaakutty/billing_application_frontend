"use client";

import { useEffect , useState } from "react";
import API from "../lib/api";

export default function productsPage(){
    const[products , setProducts ] = useState([]);
    const [loading , setLoading] = useState(true);

    //fetch product  fron backend
    useEffect(() =>{
        const fetchProduct = async () =>{
            try{
                const res = await API.get("/product");
                setProducts(res.data);
            }catch(err){
                console.error("Error fetching product:",err);
            }finally{
                setLoading(false);
            }
        };
        fetchProduct();
    },[]);

    //Add to Cart

    const addToCart = (product) =>{
        if(product.stock <= 0){
            alert("Out of Stock");
            return;
        }
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.find((item) => item._id === product._id);
        if(existing){
            existing.quantity +=1;
        }else{
            cart.push({
                _id : product._id,
                name : product.name,
                price : product.price,
                image : product.image,
                quantity :1,
            });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Add to Cart");
    };
    if(loading){
        return<p className="text-center mt-10">Loading Products...</p>
    }
    return(
        <div className="p-8">
            <h1 className="text-3x1 text-bold mb-6 text-center">Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) =>(
                    <div
                    key={product._id}
                    className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
                    >
                        <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded-lg mb-3"
                        />
                        <h2 className="text-x1 front-semobold">{product.name}</h2>
                        <p className="text-gray-600">₹{product.price}</p>
                        <p className="text-sm text-gray-500 mb-3">Stock{product.stock}</p>

                        <button onClick={() => addToCart(product)}
                        disabled = {product.stock <=0}
                        className={`w-full py-2 rounded-md text-white ${
                            product.stock >0
                            ?"bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
                        }`}
                        >{product.stock >0 ? "Add to Cart" : "Out of Stock"}</button>
                    </div>
                ))}
            </div>
        </div>
    );
}