import { NavLink } from "react-router";
import { useRegisterHook } from "../Hooks/Regsiter";
import {MessageCircle} from "lucide-react"

const Login = () => {
 const{register,LoginSubmit,handleSubmit,errors}=  useRegisterHook()
 
return (
  <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center px-4 py-12">

    <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl border border-[#EEE8E0] shadow-[0_15px_50px_rgba(80,60,40,0.08)]">

      {/* Heading */}
      <div className="text-center mb-8">

        <div className="w-14 h-14 bg-[#F2E5DF] rounded-2xl flex items-center justify-center mx-auto mb-5">
          <MessageCircle size={27} className="text-[#C45B49]" />
        </div>

        <h1 className="text-3xl font-bold text-[#292522] mb-2">
          Welcome Back
        </h1>

        <p className="text-[#817A73]">
          Login to your account to continue.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(LoginSubmit)}
        className="space-y-5"
      >

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-[#514941] mb-2">
            Email Address
          </label>

          <input
            {...register("email", {
              required: "Email is required",
            })}
            type="email"
            placeholder="Enter your email"
            className="w-full bg-[#F8F5F0] text-[#292522] placeholder:text-[#AAA29A] px-4 py-3.5 rounded-xl border border-[#E9E2D9] outline-none focus:border-[#C45B49] focus:ring-2 focus:ring-[#C45B49]/10 transition duration-200"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-[#514941] mb-2">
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
            className="w-full bg-[#F8F5F0] text-[#292522] placeholder:text-[#AAA29A] px-4 py-3.5 rounded-xl border border-[#E9E2D9] outline-none focus:border-[#C45B49] focus:ring-2 focus:ring-[#C45B49]/10 transition duration-200"
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
          <NavLink
            to="/forgot-password"
            className="text-sm font-medium text-[#C45B49] hover:text-[#A94738] transition"
          >
            Forgot Password?
          </NavLink>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#C45B49] text-white font-semibold py-3.5 rounded-xl hover:bg-[#A94738] active:scale-[0.98] transition duration-200 shadow-sm"
        >
          Login to Account
        </button>

      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-7">
        <div className="h-px bg-[#EEE8E0] flex-1"></div>
        <span className="text-xs text-[#AAA29A]">NEW HERE?</span>
        <div className="h-px bg-[#EEE8E0] flex-1"></div>
      </div>

      {/* Register Link */}
      <p className="text-[#817A73] text-sm text-center">
        Don't have an account?
        <NavLink
          to="/register"
          className="text-[#C45B49] font-semibold ml-1 hover:text-[#A94738] transition"
        >
          Create Account
        </NavLink>
      </p>

    </div>
  </div>
);

};

export default Login;