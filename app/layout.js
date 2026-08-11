import "./globals.css";

export const metadata = {
  title: "Jaykishan Soni | Software Developer",
  description:
    "Jaykishan Soni - Software Developer, Flutter Developer, React.js Developer and Android Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}