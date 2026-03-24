import { useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

export default function App() {
  const [currentState, setCurrentState] = useState("login");

  const renderCurrentState = () => {
    switch (currentState) {
      case "login":
        return <Login setCurrentState={setCurrentState} />;
      case "home":
        return <Home setCurrentState={setCurrentState} />;
      case "register":
        return <Register setCurrentState={setCurrentState} />;
      case "forgot":
        return <ForgotPassword setCurrentState={setCurrentState} />;
      default:
        return <Login setCurrentState={setCurrentState} />;
    }
  };
  return (
    <>
      {renderCurrentState()}
      <Toaster
        position="bottom-center"
        reverseOrder={false}
        toastOptions={{
          className: "",
          duration: 3000,
          style: {
            background: "#374151",
            color: "#fff",
            borderRadius: "10px",
          },
        }}
      />
    </>
  );
}
