import { useForm } from "react-hook-form";
import { NavLink } from "react-router";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const LoginSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#1C1C1C] p-8 rounded-2xl border border-[#333333] shadow-xl">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-[#A1A1AA] text-center mb-8">
          Login to your account to continue.
        </p>

        <form
          onSubmit={handleSubmit(LoginSubmit)}
          className="space-y-5"
        >

          {/* Email */}
          <div>
            <label className="block text-sm text-[#E5E5E5] mb-2">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "Email is required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-[#444444] outline-none focus:border-[#E63946] transition"
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-[#E5E5E5] mb-2">
              Password
            </label>

            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              type="password"
              placeholder="Enter your password"
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-[#444444] outline-none focus:border-[#E63946] transition"
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a
              href="/forgot-password"
              className="text-sm text-[#E63946] hover:text-white transition"
            >
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#E63946] text-white font-semibold py-3 rounded-lg hover:bg-[#C92A36] transition duration-200"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-[#A1A1AA] text-sm text-center mt-6">
          Don't have an account?
          <NavLink
            to="/"
            className="text-[#E63946] font-semibold ml-1 hover:text-white transition"
          >
            Create Account
          </NavLink>
        </p>

      </div>
    </div>
  );
};

export default Login;
