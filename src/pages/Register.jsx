import React, { useState } from "react";
import toast from "react-hot-toast";

export default function Register({ setCurrentState }) {
  const [hasChanged, setHasChanged] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState({
    username: "",
    password: "",
    name: "",
    surname: "",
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
    if (user.name.length < 2) {
      toast.error("Name must be at least 2 characters long");
      setIsLoading(false);
      return;
    }
    if (user.surname.length < 2) {
      toast.error("Surname must be at least 2 characters long");
      setIsLoading(false);
      return;
    }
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

    toast
      .promise(
        new Promise((resolve) => {
          setTimeout(() => {
            resolve();
          }, 2000);
        }),
        {
          loading: "Signing up...",
          success: "Signed up successfully!",
          error: "Failed to sign up",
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
        <h2 className="text-2xl text-white font-bold mb-4">Register</h2>
        <div className="flex items-center justify-center gap-2 w-full">
          <input
            disabled={isLoading}
            value={user.name}
            name="name"
            onChange={handleChange}
            type="text"
            placeholder="Name"
            className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <input
            disabled={isLoading}
            value={user.surname}
            name="surname"
            onChange={handleChange}
            type="text"
            placeholder="Surname"
            className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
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
          Register
        </button>
        <div className="flex items-center justify-center text-white">
          <span>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setCurrentState("login")}
              className="text-orange-500 hover:text-orange-600 font-bold hover:underline hover:cursor-pointer transition duration-300"
            >
              Login
            </button>
          </span>
        </div>
      </form>
    </div>
  );
}
