"use client";

import { useState } from "react";

const INITIAL_FORM = {
   name: "",
   email: "",
   message: "",
};

export default function ContactForm() {
   const [formData, setFormData] = useState(INITIAL_FORM);
   const [loading, setLoading] = useState(false);
   const [submitted, setSubmitted] = useState(false);

   function handleChange(event) {
      const { name, value } = event.target;

      setFormData((previous) => ({
         ...previous,
         [name]: value,
      }));
   }

   async function handleSubmit(event) {
      event.preventDefault();

      setLoading(true);
      setSubmitted(false);

      try {
         // Replace this with your API request later.
         await new Promise((resolve) => setTimeout(resolve, 1000));

         setSubmitted(true);
         setFormData(INITIAL_FORM);
      } catch (error) {
         console.error("Form submission failed:", error);
      } finally {
         setLoading(false);
      }
   }

   return (
      <form onSubmit={handleSubmit} className="pointer-events-auto w-full max-w-lg ">
         <div className="space-y-5">
            {/* Name */}
            <div>
               <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/70">
                  Name
               </label>

               <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none placeholder:text-white/30 transition focus:border-white/30"
               />
            </div>

            {/* Email */}
            <div>
               <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
                  Email
               </label>

               <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none placeholder:text-white/30 transition focus:border-white/30"
               />
            </div>

            {/* Submit */}
            <button
               type="submit"
               disabled={loading}
               className="w-full rounded-xl bg-white px-5 py-3.5 font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
               {loading ? "Sending..." : "Send Message"}
            </button>

            {/* Success */}
            {submitted && <p className="text-sm text-white/60">Message sent successfully.</p>}
         </div>
      </form>
   );
}
