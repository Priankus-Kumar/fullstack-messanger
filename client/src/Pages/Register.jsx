import { useRegisterHook } from "../Hooks/Regsiter";

const Register = () => {
  const { register, handleSubmit, RegisterSubmit, errors } = useRegisterHook();



return (
  <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center px-5 py-12">

    <div className="w-full max-w-md">

      {/* Heading */}
      <div className="text-center mb-8">
        <span className="inline-block bg-[#F2E5DF] text-[#B65343] px-4 py-2 rounded-full text-sm font-medium mb-5">
          Join the conversation
        </span>

        <h1 className="text-4xl font-bold text-[#292522] mb-3">
          Create Account
        </h1>

        <p className="text-[#817A73]">
          Join us and make every conversation meaningful.
        </p>
      </div>

      {/* Register Card */}
      <div className="bg-white p-8 rounded-3xl border border-[#EEE8E0] shadow-[0_15px_50px_rgba(80,60,40,0.07)]">

        <form
          onSubmit={handleSubmit(RegisterSubmit)}
          className="space-y-5"
        >

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-[#514941] mb-2">
              Full Name
            </label>

            <input
              {...register("name", {
                required: "Name is required",
              })}
              type="text"
              placeholder="Enter your name"
              className="w-full bg-[#F8F5F0] text-[#292522] px-4 py-3.5 rounded-xl border border-[#EAE3DA] outline-none focus:border-[#C45B49] focus:bg-white transition placeholder:text-[#AAA29A]"
            />

            {errors.name && (
              <p className="text-[#C45B49] text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#514941] mb-2">
              Email Address
            </label>

            <input
              {...register("email", {
                required: "Email is required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#F8F5F0] text-[#292522] px-4 py-3.5 rounded-xl border border-[#EAE3DA] outline-none focus:border-[#C45B49] focus:bg-white transition placeholder:text-[#AAA29A]"
            />

            {errors.email && (
              <p className="text-[#C45B49] text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#514941] mb-2">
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
              className="w-full bg-[#F8F5F0] text-[#292522] px-4 py-3.5 rounded-xl border border-[#EAE3DA] outline-none focus:border-[#C45B49] focus:bg-white transition placeholder:text-[#AAA29A]"
            />

            {errors.password && (
              <p className="text-[#C45B49] text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#C45B49] text-white font-semibold py-3.5 rounded-xl hover:bg-[#A94738] transition duration-300 shadow-sm"
          >
            Create Account →
          </button>

        </form>

        {/* Login Link */}
        <p className="text-[#817A73] text-sm text-center mt-7">
          Already have an account?

          <a
            href="/login"
            className="text-[#C45B49] font-semibold ml-1 hover:text-[#A94738] transition"
          >
            Login
          </a>
        </p>

      </div>

      {/* Footer */}
      <p className="text-center text-xs text-[#AAA29A] mt-7">
        Made for meaningful conversations ♡
      </p>

    </div>
  </div>
);



};

export default Register;
