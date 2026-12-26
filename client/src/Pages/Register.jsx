import { registerHook } from "../Hooks/Regsiter";

const Register = () => {
  const { register, handleSubmit, RegisterSubmit, errors } = registerHook();

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1C1C1C] p-8 rounded-2xl border border-[#333333] shadow-xl">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Create Account
        </h1>

        <p className="text-[#A1A1AA] text-center mb-8">
          Join us and get started today.
        </p>

        <form onSubmit={handleSubmit(RegisterSubmit)} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm text-[#E5E5E5] mb-2">
              Full Name
            </label>

            <input
              {...register("name", {
                required: "Name is required",
              })}
              type="text"
              placeholder="Enter your name"
              className="w-full bg-[#292929] text-white px-4 py-3 rounded-lg border border-[#444444] outline-none focus:border-[#E63946] transition"
            />

            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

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
                  message: "Minimum 6 characters required",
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

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#E63946] text-white font-semibold py-3 rounded-lg hover:bg-[#C92A36] transition duration-200"
          >
            Create Account
          </button>
        </form>

        <p className="text-[#A1A1AA] text-sm text-center mt-6">
          Already have an account?
          <a
            href="/login"
            className="text-[#E63946] font-semibold ml-1 hover:text-white transition"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
