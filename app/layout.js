import "./globals.css";

export const metadata = {
  title: "Real-time Chat",
  description: "Real-time chat with Firebase and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
