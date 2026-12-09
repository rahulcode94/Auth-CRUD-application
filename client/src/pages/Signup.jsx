import React from "react";
import { useState } from "react";
import { userBaseUrl } from "../../axiosInstance";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";


const Signup = () => {
  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await userBaseUrl.post('/register', signupForm);

      if (data.success) {
        toast.success(data.message)
        navigate("/login");
      }

      console.log("singupRespose", data);
    } catch (error) {
      const errorMessage = error?.response?.data;

      if (!errorMessage?.success) {
        toast.error(errorMessage.message);
      }
    }

  };





  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10 text-white">
      <Toaster />
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h1 className="mb-2 text-center text-3xl font-bold">Create your account</h1>
        <p className="mb-6 text-center text-slate-400">Join TaskFlow to manage your tasks</p>

        <form className="space-y-4"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block text-sm font-medium text-slate-200">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-cyan-300"
              name="firstName"
              required
              value={signupForm.firstName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200">Last Name</label>
            <input
              type="text"
              placeholder="Enter last name"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-cyan-300"
              name="lastName"
              value={signupForm.lastName}
              onChange={handleChange}
            />
            
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-cyan-300"
              name="email"
              required
              value={signupForm.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-200">Password</label>
            <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 focus-within:outline-2 focus-within:outline-cyan-300">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="min-w-0 flex-1 bg-transparent py-2 text-white outline-none placeholder:text-slate-500"
                name="password"
                required
                minLength={8}
                value={signupForm.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="shrink-0 text-sm font-medium text-cyan-300 hover:text-cyan-200"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-cyan-400 py-2 font-semibold text-slate-950 transition hover:bg-cyan-300"

          >
            Sign Up
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <NavLink to="/login" className="font-medium text-cyan-300 hover:underline">
            Login
          </NavLink>
        </p>
      </section>
    </main>
  );
};
export default Signup;
