import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); 
  // login | register | otp

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");

  const generatedOTP = "123456"; // demo OTP

  // 🔐 LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login Successful ✅");
      navigate("/");
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  // 📝 REGISTER
  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields ❌");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    alert("OTP sent to your email 📩 (Demo OTP: 123456)");
    setMode("otp");
  };

  // 🔢 OTP VERIFY
  const handleOTP = (e) => {
    e.preventDefault();

    if (otp === generatedOTP) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Account Created Successfully 🎉");
      navigate("/");
    } else {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      
      {/* LOGIN FORM */}
      {mode === "login" && (
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-xl w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Login 🔐
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border mb-4 rounded-lg"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border mb-4 rounded-lg"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600">
            Login
          </button>

          <p className="text-center mt-4 text-sm">
            Don’t have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => setMode("register")}
            >
              Register
            </span>
          </p>
        </form>
      )}

      {/* REGISTER FORM */}
      {mode === "register" && (
        <form
          onSubmit={handleRegister}
          className="bg-white p-8 rounded-2xl shadow-xl w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Register 📝
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border mb-4 rounded-lg"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border mb-4 rounded-lg"
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 border mb-4 rounded-lg"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600">
            Register & Send OTP
          </button>

          <p className="text-center mt-4 text-sm">
            Already have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => setMode("login")}
            >
              Login
            </span>
          </p>
        </form>
      )}

      {/* OTP FORM */}
      {mode === "otp" && (
        <form
          onSubmit={handleOTP}
          className="bg-white p-8 rounded-2xl shadow-xl w-96"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Verify OTP 🔐
          </h2>

          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full p-3 border mb-4 rounded-lg text-center tracking-widest"
            onChange={(e) => setOtp(e.target.value)}
          />

          <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600">
            Verify OTP
          </button>
        </form>
      )}
    </div>
  );
}

export default Login;