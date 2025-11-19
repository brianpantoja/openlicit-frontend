import Image from "next/image";
import { Button } from "@/shared/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[url('/images/FONDO_INICIO.png')] bg-cover bg-center bg-no-repeat flex flex-col">
      
      {/* Navbar */}
      <nav className="flex flex-col sm:flex-row items-center  sticky top-0 z-50 justify-between px-4 sm:px-10 py-4 gap-4 sm:gap-0 backdrop-blur-[2px] bg-black/20">
        <div className="flex items-center space-x-3">
          <Image
            src="/images/logo.png"
            alt="Logo OpenLicit"
            width={55}
            height={55}
            className="object-contain"
          />
          <h1 className="text-teal-300 font-bold text-xl tracking-wide">
            OpenLicit
          </h1>
        </div>

        {/* NAV LINKS */}
        <ul className="flex flex-row sm:flex-row justify-center sm:justify-end items-center gap-4 text-teal-50 font-medium text-sm sm:text-base">
          <li className="hover:text-teal-200 cursor-pointer transition">
            Inicio
          </li>
          <li className="hover:text-teal-200 cursor-pointer transition">
            Acerca
          </li>
          <li className="hover:text-teal-200 cursor-pointer transition">
            Contacto
          </li>
          <li>
            <Link href="/login">
              <button className="bg-teal-700 hover:bg-teal-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition">
                Iniciar sesión
              </button>
            </Link>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <div className="
        flex flex-col-reverse md:flex-row items-center justify-center
        px-4 sm:px-10 lg:px-20  
        py-10 sm:py-12 md:py-20
        max-w-7xl mx-auto w-full 
        flex-grow
      ">
        
        {/* TEXT */}
        <div className="max-w-xl text-center md:text-left mt-10 md:mt-0 px-2">
          <h1 className="
            text-2xl  
            sm:text-3xl  
            md:text-5xl  
            font-bold 
            text-teal-200 
            leading-tight 
            md:leading-snug 
            text-center 
            md:text-left
          ">
            Gestiona tus procesos públicos con inteligencia y automatización
          </h1>

          <p className="
            text-white 
            mt-4 sm:mt-6 
            text-sm 
            sm:text-base 
            md:text-lg 
            leading-relaxed 
            text-center 
            md:text-justify
          ">
            Nuestra plataforma te permite consultar, gestionar y aplicar fácilmente a procesos de contratación pública en Colombia. Optimiza tu tiempo, automatiza búsquedas y lleva el control de tus postulaciones con una interfaz moderna, ágil y segura.
          </p>

          <div className="flex justify-center md:justify-start mt-6 sm:mt-8">
            <Link href="/register">
              <Button className="
                bg-teal-700 hover:bg-teal-600 
                text-white px-6 py-3 rounded-lg 
                text-base sm:text-lg 
                shadow-md 
                transition-transform duration-300 
                hover:scale-105 hover:shadow-xl
              ">
                Regístrate
              </Button>
            </Link>
          </div>
        </div>

        {/* IMAGE */}
        <div className="w-full flex justify-center md:w-1/2 mb-6 md:mb-0">
          <Image
            src="/images/img.png"
            alt="Ilustración del sistema"
            width={650}
            height={450}
            className="
              w-10/12 
              xs:w-9/12 
              sm:w-8/12 
              md:w-full 
              max-w-[600px] 
              h-auto 
              object-contain 
              drop-shadow-xl
            "
            priority
          />
        </div>
      </div>
    </section>
  );
}
