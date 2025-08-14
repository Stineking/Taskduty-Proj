import React from 'react'

export default function Register() {
  return (
    <main className="flex flex-col items-center min-h-screen mt-20">
      <h1 className="text-center mb-5 text-3xl font-bold">Register for an account</h1>
      <div>
        <form className="border border-[#DCDCDD] flex flex-col items-center gap-4 p-4">
          <input type="text" placeholder="Username" className="input h-[45px] text-[17px]" />
          <input type="email" placeholder="Email" className="input h-[45px] text-[17px]" />
          <input type="text" placeholder="Password" className="input h-[45px] text-[17px]" />
          <button type="button" className="bg-[#974FD0] px-30 py-2 text-white text-xl rounded-sm cursor-pointer">
            Register
          </button>
        </form>
      </div>
    </main>
  )
}
