"use client";
import Image from "next/image";
import { Button } from "@/shared/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-teal-50 via-teal-200 to-teal-300 flex flex-col">
      {/* Navbar */}
      <nav className="flex flex-col sm:flex-row items-center justify-between px-6 sm:px-10 py-5 gap-3 sm:gap-0">
        <div className="flex items-center space-x-3">
          <Image
            src="/images/openlicitcorto.png"
            alt="Logo OpenLicit"
            width={45}
            height={45}
            className="object-contain"
          />
          <h1 className="text-teal-900 font-bold text-lg sm:text-xl tracking-wide">
            OpenLicit
          </h1>
        </div>

        <ul className="flex flex-wrap justify-center sm:justify-end items-center space-x-6 text-gray-800 font-medium text-sm sm:text-base">
          <li className="hover:text-teal-700 cursor-pointer transition-colors">Inicio</li>
          <li className="hover:text-teal-700 cursor-pointer transition-colors">Acerca</li>
          <li className="hover:text-teal-700 cursor-pointer transition-colors">Contacto</li>
          <li className="mt-2 sm:mt-0">
            <Link
                  href="/login"
                  className="text-[#014452] hover:underline"
                >
               <button className="bg-teal-200 hover:bg-teal-300 text-gray-800 font-semibold px-4 py-2 rounded-lg shadow-sm transition">
              Iniciar sesión
            </button>
           </Link>
          </li>
        </ul>
      </nav>

      {/* Hero Content */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-10 lg:px-20 py-10 sm:py-16 md:py-20 lg:py-28 max-w-7xl mx-auto w-full">
        {/* Texto */}
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-900 leading-tight md:leading-snug text-justify">
            Gestiona tus procesos públicos con inteligencia y automatización
          </h1>
          <p className="text-gray-900 mt-6 sm:mt-8 text-base sm:text-lg leading-relaxed text-justify">
            Nuestra plataforma te permite consultar, gestionar y aplicar
            fácilmente a procesos de contratación pública en Colombia, todo
            desde un solo lugar. Optimiza tu tiempo, automatiza búsquedas y
            lleva el control de tus postulaciones con una interfaz moderna, ágil
            y segura.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
             <Link
                  href="/register"
                  className="text-[#014452] hover:underline"
                >
                   <Button className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg text-lg shadow-md transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
              Registrate 
                
            </Button>
          </Link>
          </div>
        </div>

        {/* Imagen */}
        <div className="mb-10 md:mb-0 md:w-1/2 flex justify-center w-full">
          <Image
            src="/images/img.png"
            alt="Ilustración del sistema"
            width={700}
            height={500}
            className="w-10/12 sm:w-9/12 md:w-full max-w-[750px] h-auto object-contain drop-shadow-xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}