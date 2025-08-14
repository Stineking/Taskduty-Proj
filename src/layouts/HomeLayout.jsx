import React from "react";
import { Outlet } from "react-router";
import { NavLink } from "react-router";

export default function HomeLayout() {
  return (
    <header className="min-h-screen">
      <nav className="flex mx-auto container justify-between items-center p-4">
        <div>
          <NavLink to="/">
            <img src="/public/logo-cQYmEuE8.svg" alt="logo-img" />
          </NavLink>
        </div>
        <div className="md:hidden">
          <img src="/public/icon-menu.svg" alt="menu-icon" />
        </div>
        <div className="gap-4 hidden md:flex">
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div> 
      </nav>
      <Outlet />
    </header>
  );
}
