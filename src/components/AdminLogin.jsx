import { useState } from "react";

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-screen bg-white overflow-hidden">
      <header className="h-20 bg-white flex items-center justify-end px-8 border-b border-gray-100">
        <button
          className="
            rounded-md
            bg-blue-600
            px-5
            py-2.5
            text-sm
            font-medium
            text-white
            shadow-sm
            transition
            hover:bg-blue-700
            active:scale-[0.97]
            focus:outline-none
            focus:ring-4
            focus:ring-blue-300
          "
        >
          Contact Support
        </button>
      </header>
      <div className="grid h-[calc(100vh-5rem)] lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">
        <div className="flex items-center justify-center bg-violet-50 px-6">
          <div className="w-full max-w-lg">

            <h1 className="text-[28px] font-bold text-gray-900 mb-2">
              Admin Login
            </h1>

            <p className="text-[15px] leading-6 text-gray-600 mb-8 max-w-sm">
              Clarity gives you the blocks and components you need to create a truly professional website.
            </p>
            <div className="bg-white rounded-3xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.15)] p-8 sm:p-10">

              <h2 className="text-base font-semibold text-gray-900 mb-6">
                Login to your dashboard
              </h2>
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="@username"
                  className="
                    w-full
                    rounded-md
                    border
                    border-gray-300
                    px-4
                    py-3
                    text-sm
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-500
                    focus:outline-none
                  "
                />
              </div>
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="************"
                    className="
                      w-full
                      rounded-md
                      border
                      border-gray-300
                      px-4
                      py-3
                      pr-12
                      text-sm
                      focus:border-blue-500
                      focus:ring-2
                      focus:ring-blue-500
                      focus:outline-none
                    "
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="
                      absolute
                      inset-y-0
                      right-3
                      flex
                      items-center
                      text-gray-400
                      hover:text-gray-600
                      focus:outline-none
                    "
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>
              <button
                className="
                  w-full
                  rounded-md
                  bg-blue-600
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-md
                  transition
                  hover:bg-blue-700
                  active:scale-[0.98]
                  focus:outline-none
                  focus:ring-4
                  focus:ring-blue-300
                "
              >
                Login As Admin
              </button>

            </div>
          </div>
        </div>
        <div className="hidden lg:block h-full overflow-hidden">
          <img
            src="/Login-reg.png"
            alt="Login Illustration"
            className="h-full w-full object-cover select-none"
          />
        </div>

      </div>
    </div>
  );
}
