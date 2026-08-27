import "./globals.css";

export const metadata = {
   title: "3D Interactive Website",
   description: "Next.js and React Three Fiber website",
};

export default function RootLayout({ children }) {
   return (
      <html lang="en">
         <body>{children}</body>
      </html>
   );
}
