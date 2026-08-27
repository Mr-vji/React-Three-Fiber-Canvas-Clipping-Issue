"use client";

import ContactForm from "./ContactForm";
import HeroScene from "./HeroScene";

export default function Hero() {
   return (
      <section className="relative min-h-[100dvh] w-full bg-[#080808]">
         {/* =====================================================
             MAIN HERO CONTAINER
         ====================================================== */}

         <div className="relative w-full">
            <div className="flex w-full flex-col lg:grid lg:min-h-[100dvh] lg:grid-cols-2">
               {/* =================================================
                   THREE.JS CANVAS
                   MOBILE — TOP 50%
                   DESKTOP — RIGHT 50%
               ================================================== */}

               <div
                  className="
                     relative
                     order-1
                     h-[50dvh]
                     w-full
                     lg:order-2
                     lg:h-[100dvh]
                  "
               >
                  <HeroScene />
               </div>

               {/* =================================================
                   CONTACT SECTION
                   MOBILE — BOTTOM
                   DESKTOP — LEFT 50%
               ================================================== */}

               <div
                  className="
                     relative
                     z-20
                     order-2
                     flex
                     min-h-[50dvh]
                     w-full
                     items-center
                     justify-center
                     lg:order-1
                     lg:min-h-[100dvh]
                  "
               >
                  <div className="w-full max-w-xl px-6 py-10 sm:px-8 lg:px-0 ">
                     <div className="mb-8">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/50">
                           Get in touch
                        </p>

                        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                           Let's build
                           <span className="block text-white/50">something great.</span>
                        </h1>

                        <p className="mt-6 max-w-md text-base leading-7 text-white/60">
                           Have a project in mind? Send us a message and let's discuss how we can
                           bring your idea to life.
                        </p>
                     </div>

                     <ContactForm />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
