

import "./globals.css";
import { TodoProvider } from "./context/TodoContext";
import { Toaster } from "react-hot-toast";
export const metadata = {
  title: "Todo App with nextjs",
  description: "A Todo app with persistent localStorage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TodoProvider>
          {children}
           <Toaster
            position="top-center"
            reverseOrder={false}
            gutter={8}
            containerStyle={{}}
            toastOptions={{
              className: "",
              duration: 3000,
              style: { background: "#333", color: "#fff" },
            }}  />
        </TodoProvider>
      </body>
    </html>
  );
}
