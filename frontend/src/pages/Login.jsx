import { useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const { data } = await axios.post(

        "http://localhost:8001/api/auth/login",

        {
          email,
          password,
        }

      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      toast.success("Login Success");

      navigate("/");

    } catch (error) {

      toast.error("Invalid Credentials");

    }

  };


  return (

    <div className="flex justify-center items-center h-[80vh]">

      <form

        onSubmit={handleSubmit}

        className="bg-slate-800 p-10 rounded-2xl w-[400px]"

      >

        <h1 className="text-4xl font-bold mb-8">

          Login

        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-slate-700"
        />

        <button
          type="submit"
          className="w-full bg-pink-500 py-4 rounded-xl"
        >

          Login

        </button>

      </form>

    </div>

  );
}

export default Login;