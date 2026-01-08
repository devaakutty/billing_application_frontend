"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Homepage(){
    const router  = useRouter();
    typeof window !=="undefined" ? localStorage.getItem("userName") :"";

return(
    <div className="min-h-screen bg-gray-100 p-6">
        {/*Hearder */}
        <div className="bg-white shadow-md rounded-x1 p-6 flex justify-between items-center mb-8"> 
            <div>
                <h1 className="text-2x1 font-bold text-gray-700">Tesh Hub</h1>
                <p className="text-gray-600">Welcome{ userName ||"Staff"}</p>
            </div>
            <button 
            onClick={() =>{
                localStorage.clear();
                window.location.href="/login";
            }}
            className="bg-red-500 text-white rounded-lg hover:bg-red-700 transition">
                Logout
            </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/**Product */}
            <Link href={"/product"}
            className="bg-white rounded-2x1 shadow-md hover:shadow--x1 transition">
                <h2 className="text-x1 font-semibold text-gray-700 mb-2">Product</h2>
                <p className="text-gray-700"> View & manage all products</p>
            </Link>

            {/**cart */}
            <Link href={"/cart"}
            className="bg-white rounded-2x1 shadow-md hover:shadow--x1 transition">
                <h2 className="text-x1 font-semibold text-gray-700 mb-2">Cart</h2>
                <p className="text-gray-700"> Select Item for Billing</p>
            </Link>

            {/**customer */}
            <Link href={"/customer"}
            className="bg-white rounded-2x1 shadow-md hover:shadow--x1 transition">
                <h2 className="text-x1 font-semibold text-gray-700 mb-2">Customers</h2>
                <p className="text-gray-700"> Manage Customer Details</p>
            </Link>

            {/**billing */}
            <Link href={"/billing"}
            className="bg-white rounded-2x1 shadow-md hover:shadow--x1 transition">
                <h2 className="text-x1 font-semibold text-gray-700 mb-2">Billing</h2>
                <p className="text-gray-700"> Create invoices & payments</p>
            </Link>
        </div>
    </div>
);
}