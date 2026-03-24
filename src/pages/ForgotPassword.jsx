import React, { useState } from "react";
import toast from "react-hot-toast";

const ForgotPassword = ({ setCurrentState }) => {
  const [hasChanged, setHasChanged] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (!hasChanged) {
      setHasChanged(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasChanged(false);
    setIsLoading(true);
    if (email.length < 5 || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    toast
      .promise(
        new Promise((resolve) => {
          setTimeout(() => {
            resolve();
          }, 2000);
        }),
        {
          loading: "Sending reset link...",
          success: "Reset link sent successfully!",
          error: "Failed to send reset link",
        },
      )
      .then(() => {
        setTimeout(() => {
          setCurrentState("login");
        }, 1000);
      });
  };
  return (
    <div className="flex bg-gray-900 justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="flex sm:min-w-lg flex-col gap-4 bg-gray-800 p-8 rounded-lg"
      >
        <h2 className="text-2xl font-bold text-white">Forgot Password</h2>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          type="submit"
          disabled={!hasChanged || isLoading}
          className={`p-2 rounded bg-orange-600 text-white font-bold hover:bg-orange-700 ${
            (!hasChanged || isLoading) && "opacity-50 cursor-not-allowed bg-gray-600"
          }`}
        >
          {isLoading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
