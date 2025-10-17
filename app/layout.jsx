export const metadata = { title: "Recorrido ABB", description: "Animación de recorridos PreOrden, InOrden y PostOrden" };
import "./(styles)/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
