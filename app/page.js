// import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-orange-300 to-yellow-200 px-3 gap-10">

      {/* 🔹 Main Card */}
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-10 text-center">
        <h1 className="text-4xl font-extrabold mb-2 text-gray-800">Tech Hub</h1>
        <p className="text-gray-500 mb-10">Thank you for your business!</p>
        
        <div className="flex flex-col gap-4">
          <Link
            href="/login"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
            Login
          </Link>
          {/* Uncomment if you want Register
          <Link
            href="/register"
            className="w-full bg-green-500 text-lg text-white rounded-xl py-3 font-semibold hover:bg-green-700 transition"
          >
            Register
          </Link>  */}
        </div>

        <p className="text-sm text-gray-400 mt-8">© 2026 Billing App</p>
      </div>
    </div>
  );
}
