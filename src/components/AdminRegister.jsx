import { useState } from "react";

export default function AdminRegister() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-screen bg-white overflow-hidden">
      <header className="h-20 bg-white flex items-center justify-end px-8 border-b border-gray-100">
        <button className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-4 focus:ring-blue-300">
          Contact Support
        </button>
      </header>
      <div className="grid h-[calc(100vh-5rem)] lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">
        <div className="flex items-center justify-center bg-violet-50 px-6">
          <div className="w-full max-w-lg">

            <h1 className="text-[26px] font-bold text-gray-900 mb-1">
              Admin Registration
            </h1>

            <p className="text-sm text-gray-600 mb-5 max-w-sm">
              Create your administrator account.
            </p>
            <div className="bg-white rounded-3xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.15)] p-8">

              <h2 className="text-sm font-semibold text-gray-900 mb-4">
                Register new admin
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    First Name
                  </label>
                  <input className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Last Name
                  </label>
                  <input className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Username
                  </label>
                  <input className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 text-gray-400"
                    >
                      {showPassword ? "🙈" : "👁"}
                    </button>
                  </div>
                </div>

              </div>

              <button className="mt-5 w-full rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300">
                Register Admin
              </button>

            </div>
          </div>
        </div>

        <div className="hidden lg:block h-full overflow-hidden">
          <img
            src="/Login-reg.png"
            alt="Register"
            className="h-full w-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}
