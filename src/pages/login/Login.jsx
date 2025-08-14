import React from "react";

export default function Login() {
  return (
    <main className="flex flex-col items-center min-h-screen mt-20">
      <h1 className="text-center mb-5 text-3xl font-bold">Login to your account</h1>
      <div>
        <form className="border border-[#DCDCDD] flex flex-col items-center gap-4 p-4">
          <input type="text" placeholder="Username" className="input h-[45px] text-[17px]" />
          <input type="text" placeholder="Password" className="input h-[45px] text-[17px]" />
          <button type="button" className="bg-[#974FD0] px-33 py-2 text-white text-xl rounded-sm cursor-pointer">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
