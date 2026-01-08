"use client";
import { useState , useEffect} from "react";
import API from "../lib/api"
import { useRouter } from "next/navigation";

export default function BillingPage(){
    const [cart , setCart] = useState([]);
    const [customer , setCustomer] =useState({
        name :"",
        phone_number :"",
        email : "",
    });
    const [tax ,setTax] = useState(0);
    const [discount ,setDiscount] = useState(0);
    const router = useRouter();

    //load carts
    useEffect(() =>{
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(storedCart);
    },[]);

    const subTotal = cart.reduce(
        (sum ,item) =>sum + item.price * item.quantity,
        0
    );
    const grandTotal = subTotal + Number(tax) - Number(discount)

    //Handle Customer
    const handleChange = (e) =>{
        setCustomer({...customer,[e.target.name]:e.target.value});
    };

    //save Invoice
    const handleSaveInvoice = async () =>{
        if(!customer.name || !customer.phone_number || !customer.email){
            alert("please enter customer details");
            return;
        };

        if(cart.length === 0){
            alert("Cart is empty");
            return;
        }

        try{
            const token = localStorage.getItem("token");

            const InvoiceData = {
                customer,
                items : cart.map((item) =>({
                    product : item._id,
                    quantity : item.quantity,
                    price : item.price,
                    total : item.price * item.quantity,
                })),
                subTotal,
                tax,
                discount,
                grandTotal,
            };
            await API.post("/invoice",InvoiceData,{
                headers:{
                    Authorization : `Bearer ${token }`,
                },
            });

             alert("Invoice saved successfully ");

            //Clear Cart
            localStorage.removeItem("cart");
            router.push("/product");
        }catch(error){
            console.error(error)
            alert("failed to save invoice");
        }
    };

    return(
        <div className="p-8 max-w-5x1 mx-auto">
            <h1 className="text-3x1 font-bold mb-6 text-center">Billing</h1>
           {/*customer details*/}
           <div className="bg-white shadow p-6 rounded-lg mb-6">
            <h2 className=" text-x1 font-semibold mb-4">Customer</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                type="text" name="Name"
                value={customer.name} placeholder="Customer Name"
                onChange={handleChange} className="border p-2 rounded-lg"/>
                <input
                type="number" name="phone_number"
                value={customer.phone_number} placeholder="Phone Number"
                onChange={handleChange} className="border p-2 rounded-lg"/>
                <input
                type="email" name="Email"
                value={customer.email} placeholder="Email"
                onChange={handleChange} className="border p-2 rounded-lg"/>
            </div>
           </div>
           {/*Cart View */}
           <div className="bg-white p-6 shadow rounded-lg mb-6">
            <h2 className="text-x1 font-semibold mb-4">Order Items</h2>
            {cart.map((item) =>(
                <div key={item._id}
                className="flex justify-between border-b pb-2 mb-2">
                    <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="font-sm bg-gray-500">₹{item.price} x {item.quantity}</p>
                    </div>
                    <p className="font-semibold">₹{item.price * item.quantity}</p>
                </div>
            ))}
           </div>
           {/*Summary*/}
           <div className="bg-white shadow p-6 rounded-lg">
            <h2 className="text-x1 font-semibold mb-4"> Invoice Summary</h2>
            <div className="space-y-3">
                <div className=" flex justify-between">
                    <span>SubTotal</span>
                    <span>₹{subTotal}</span>
                </div>
                <div className="flet justify-between">
                    <span>Tax</span>
                    <input type="number" value={tax} onChange={(e) =>setTax(e.target.value)}
                    className="border p-1 w-24 text-right"/>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                    <span>Grand Total</span>
                    <span>₹{grandTotal}</span>
                </div>
            </div>
            <button className="mt-6 w-full bg-green-500 font-white hover:bg-green-700 py-3 rounded-lg">
                Save Invoice 
            </button>
           </div>
        </div>
    );
}