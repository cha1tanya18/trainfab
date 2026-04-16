// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
//  import axios from "axios";
// function Login() {
//   const navigate = useNavigate();

//   const [mode, setMode] = useState("login"); .....
//   // login | register | otp

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
  
//   // 🔐 LOGIN


// const handleLogin = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password,
//     });

//     localStorage.setItem("token", res.data.token);
//     alert("Login Successful ✅");
//     navigate("/");

//   } catch (err) {
//     alert(err.response?.data?.message || "Login failed ❌");
//   }
// };

// const handleLogin = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await axios.post("http://localhost:5000/api/auth/login", {
//       email,
//       password,
//     });

//     localStorage.setItem("token", res.data.token);
//     alert("Login Successful ✅");
//     navigate("/");

//   } catch (err) {
//     alert(err.response?.data?.message || "Login failed ❌");
//   }
// };
//   // 📝 REGISTER
//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!email || !password || !confirmPassword) {
//       alert("Please fill all fields ❌");
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert("Passwords do not match ❌");
//       return;
//     }
//   }
  


//   return (
//     <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      
//       {/* LOGIN FORM */}
//       {mode === "login" && (
//         <form
//           onSubmit={handleLogin}
//           className="bg-white p-8 rounded-2xl shadow-xl w-96"
//         >
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             Login 🔐
//           </h2>

//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 border mb-4 rounded-lg"
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 border mb-4 rounded-lg"
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600">
//             Login
//           </button>

//           <p className="text-center mt-4 text-sm">
//             Don’t have an account?{" "}
//             <span
//               className="text-blue-500 cursor-pointer"
//               onClick={() => setMode("register")}
//             >
//               Register
//             </span>
//           </p>
//         </form>
//       )}

//       {/* REGISTER FORM */}
//       {mode === "register" && (
//         <form
//           onSubmit={handleRegister}
//           className="bg-white p-8 rounded-2xl shadow-xl w-96"
//         >
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             Register 📝
//           </h2>

//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 border mb-4 rounded-lg"
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 border mb-4 rounded-lg"
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Confirm Password"
//             className="w-full p-3 border mb-4 rounded-lg"
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />

//           <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600">
//             Register & Send OTP
//           </button>

//           <p className="text-center mt-4 text-sm">
//             Already have an account?{" "}
//             <span
//               className="text-blue-500 cursor-pointer"
//               onClick={() => setMode("login")}
//             >
//               Login
//             </span>
//           </p>
//         </form>
//       )}

//       {/* OTP FORM */}
//       {mode === "otp" && (
//         <form
//           onSubmit={handleOTP}
//           className="bg-white p-8 rounded-2xl shadow-xl w-96"
//         >
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             Verify OTP 🔐
//           </h2>

//           <input
//             type="text"
//             placeholder="Enter OTP"
//             className="w-full p-3 border mb-4 rounded-lg text-center tracking-widest"
//             onChange={(e) => setOtp(e.target.value)}
//           />

//           <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600">
//             Verify OTP
//           </button>
//         </form>
//       )}
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // 🔐 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login Successful ✅");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    }
  };

  // 📝 REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields ❌");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
  name,
  email,
  password,
  confirmPassword,
});

      alert("Registered Successfully 🎉");

      // if backend returns token → auto login
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/");
      } else {
        setMode("login");
      }

    } catch (err) {
      
  console.log(err.response?.data); // 👈 keep this for debugging
  alert(err.response?.data?.msg || err.response?.data?.message || "Register failed ❌");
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
  type="text"
  placeholder="Name"
  className="w-full p-3 border mb-4 rounded-lg"
  onChange={(e) => setName(e.target.value)}
/>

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
            Register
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
    </div>
  );
}

export default Login;