import React from "react";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <>
      <header className="w-full flex items-center justify-around bg-red-700 p-8 text-white">
        <img
          className="bg-white h-24 rounded-2xl"
          src="/img/logo-op.png"
          alt=""
        />
        <nav className="flex gap-8 font-bold">
          <Link
            to="/"
            className="hover:bg-white hover:text-red-800 p-2 rounded-2xl"
          >
            INICIO
          </Link>
          <Link
            className="hover:bg-white hover:text-red-800 p-2 rounded-2xl"
            to="/Characters"
          >
            PERSONAJES
          </Link>
          <Link
            className="hover:bg-white hover:text-red-800 p-2 rounded-2xl"
            to="/Crews"
          >
            BANDAS PIRATA
          </Link>
          <Link
            className="hover:bg-white hover:text-red-800 p-2 rounded-2xl"
            to="/Boats"
          >
            BARCOS
          </Link>
        </nav>
      </header>
    </>
  );
}
