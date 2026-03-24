import React, { useState } from "react";
import toast from "react-hot-toast";

export default function Login({ setCurrentState }) {
  const [hasChanged, setHasChanged] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    if (!hasChanged) {
      setHasChanged(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasChanged(false);
    setIsLoading(true);
    if (user.username.length < 5) {
      toast.error("Username must be at least 5 characters long");
      setIsLoading(false);
      return;
    }
    if (user.password.length < 5) {
      toast.error("Password must be at least 5 characters long");
      setIsLoading(false);
      return;
    }
    if (user.username === "admin" && user.password === "admin") {
      toast
        .promise(
          new Promise((resolve) => {
            setTimeout(() => {
              resolve();
            }, 2000);
          }),
          {
            loading: "Logging in...",
            success: "Logged in successfully!",
            error: "Failed to log in",
          }
        )
        .then(() => {
          setTimeout(() => {
            setCurrentState("home");
          }, 1000);
        });
    } else {
      toast.error("Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex bg-gray-900 justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="flex sm:min-w-lg flex-col gap-4 bg-gray-800 p-8 rounded-lg"
      >
        <h2 className="text-2xl text-white font-bold mb-4">Login</h2>
        <input
          disabled={isLoading}
          value={user.username}
          name="username"
          onChange={handleChange}
          type="text"
          placeholder="Username"
          className="p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <input
          disabled={isLoading}
          value={user.password}
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="Password"
          className="p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          disabled={!hasChanged || isLoading}
          type="submit"
          className="bg-orange-600 disabled:bg-gray-600 hover:cursor-pointer disabled:opacity-70 text-white py-2 rounded hover:bg-orange-700 transition duration-300"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setCurrentState("forgot")}
          className="text-orange-500 hover:text-orange-600 hover:underline hover:cursor-pointer transition duration-300 max-w-fit"
        >
          Forget password?
        </button>
        <div className="flex items-center justify-center text-white">
          <span>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => setCurrentState("register")}
              className="text-orange-500 hover:text-orange-700 font-bold hover:underline hover:cursor-pointer transition duration-300"
            >
              Register
            </button>
          </span>
        </div>
      </form>
    </div>
  );
}
