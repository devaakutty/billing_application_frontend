"use client";

import { useRouter } from "next/navidation";
import { useEffect , useState } from "react";

export default function CartPage(){
    const[cart , setCart] = useState([]);
    const router = useRouter();

    //load cart from product localstorage
    useEffect(() =>{
        JSON.parse(localStorage.getItem("cart")) || [];
        setCart(storedCart)
    },[]);

    //update quantity
    const updateOty = (id , qty) =>{
        const updatedCart = cart.map((item) =>
        item._id ===id ?{...item, quantity : qty } : item 
    );
    setCart(updatedCart);
    localStorage.setItem("cart" ,JSON.stringify(updatedCart))
    };

    //Remove item
    const removeItem = (id) =>{
        const updatedCart = cart.filter((item) => item._id !== id);
        setCart(updatedCart);
        localStorage.setItem("cart",JSON.stringify(updatedCart));
    };
    const subTotal = cart.reduce(
        (sum ,item) => sum + item.price *  item.quantity,
        0
    );

    return(
        <div className="p-8 max-w-4x1 mx-auto">
            <h1 className="text-3x1 font-bold mb-6 text-center">Cart </h1>
            {cart.length === 0 ? (
                <p className="text-gray-500 text-center">Your cart is empty </p>
            ):(
                <>
                <div className="bg-white shadow rounded-lg p-6 space-y-4">
                    {cart.map((item) =>(
                        <div key={item._id}
                        className="flex justify-between item-center border-b pb-3">
                            <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-gray-500">₹{item.price}</p>
                            </div>

                            <div className="flex item-center gap-2">
                                <input
                                type="Number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) =>
                                    updateOty(item._id, Number(e.target.value))
                                }/>
                                <button className="text-sm text-red-500">Remove</button>
                            </div>
                            <p className="font-semibold">₹{item.price * item.quantity}</p>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between items-center mt-6">
                    <h2 className="text-x1 font-bold">SubTotal : ₹{subTotal}</h2>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                    onChange={() => router.push("/billing")}>Proceed to Billing</button>
                </div>
                </>
            )}

        </div>
    );
}