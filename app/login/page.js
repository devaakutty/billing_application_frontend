    "use client";
    import { useRouter } from "next/navigation";
    import { useState } from "react";
    import API from "../lib/api";


    export default function UserLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    
    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        
        try {
            const res = await API.post("api/user/login", { email, password });
            const token = res.data?.token;
            const loggedInUser = res.data?.user;

            if (!token || !loggedInUser) {
            setError("Login failed: no user data returned");
            return;
            }
            
            localStorage.setItem("token", token);
            localStorage.setItem("userName", loggedInUser.name);
            localStorage.setItem("userName", loggedInUser.email);
            localStorage.setItem("userRole", loggedInUser.role);

            // router.push("/dashboard");
        } catch (err) {
            console.error("Login error:", err.response || err);
            setError(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
        };

return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-orange-300 to-yellow-200 px-3 gap-10">
    <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="font-semibold text-2xl text-center mb-6">Staff Login</h1>

        {error && (
        <p className="bg-red-200 text-red-700 p-2 rounded mb-4 text-sm">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
        <div>
            <label className="block text-sm font-thin text-gray-800 mb-1">
            Email
            </label>
            <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            />
        </div>

        <div>
            <label className="block text-sm font-thin text-gray-800 mb-1">
            Password
            </label>
            <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            />
        </div>

        <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
            Login
        </button>
        </form>
    </div>
    </div>
);
}
