import React from "react";

export default function Home() {
  return (
    <>
      <main className="grid grid-cols-12 container mx-auto min-h-screen justify-between items-center px-4 mb-5">
        <div className="col-span-12 lg:col-span-6 justify-center">
          <h1 className="text-5xl font-bold">
            Manage your Task on <br/> <span className="text-[#974FD0]">TaskDuty</span>
          </h1>
          <p className="py-3 md:pr-38 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
            debitis esse nostrum libero cum, dolor repudiandae vitae eaque non
            ex facilis fugit temporibus ipsam officiis ut! Laudantium excepturi
            distinctio suscipit accusantium beatae nulla ipsa unde praesentium?
          </p>
          <button to="/" className="bg-[#974FD0] py-2 px-4 rounded-sm text-[20px] text-[#FFFFFF] cursor-pointer">Go To My Task</button>
        </div>
        <div className="col-span-6">
          <img src="/public/hero-eGcUghao.png" alt="hero-img" className="w-full h-full"/>
        </div>
      </main>
    </>
  );
}
