import React from "react";
export default function Signup() {
  return (
    <div className="p-8">
      <h2 className="text-2xl">Signup</h2>
      <input className="block border p-2 my-2 w-full" placeholder="Email" />
      <input className="block border p-2 my-2 w-full" placeholder="Password" type="password" />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Signup</button>
    </div>
  );
}
