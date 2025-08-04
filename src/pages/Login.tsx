import React from "react";
export default function Login() {
  return (
    <div className="p-8">
      <h2 className="text-2xl">Login</h2>
      <input className="block border p-2 my-2 w-full" placeholder="Email" />
      <input className="block border p-2 my-2 w-full" placeholder="Password" type="password" />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </div>
  );
}
