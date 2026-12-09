import { useState,useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import { userBaseUrl } from "../../axiosInstance";

const Login = () => {
  const [loignForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);

  const userAuth = localStorage.getItem("userAuth");
  const authUser = JSON.parse(userAuth);

  //we will not give access to login page if user is alrady loged in
  useEffect(() => {
    if (authUser?.isLogin) {
      navigate('/all-task')
    }
  }, [])





  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await userBaseUrl.post("/login", loignForm);
      const authData = {
        isLogin: true,
        token: data?.token,
      };
      console.log(authData)

      if (data?.success) {
        localStorage.setItem('userAuth', JSON.stringify(authData))
        toast.success(data?.message, { duration: 2000 })
        navigate('/all-task')
      }
      console.log("login-response", data);


    } catch (error) {
      console.log("login-err", error);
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
        <h1 className="mb-2 text-center text-3xl font-bold">Welcome back</h1>
        <p className="mb-6 text-center text-slate-400">Login to TaskFlow</p>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-slate-200">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-cyan-300"
              name="email"
              required
              value={loignForm.email}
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
                value={loignForm.password}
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
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-400">
          Don’t have an account?{" "}
          <NavLink to="/signup" className="font-medium text-cyan-300 hover:underline">
            Sign Up
          </NavLink>
        </p>
      </section>
    </main>
  );
};
export default Login;
