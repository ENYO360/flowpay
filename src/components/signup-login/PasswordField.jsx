import { useState } from "react";

export default function PasswordField({ label, ...props }) {
  const [show, setShow] = useState(false);

  return (
    <div className="mb-5">
      <label className="block text-[18px] mb-2">{label}</label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          className="w-full bg-[#D9D9D9] text-black rounded-md px-3 py-2 pr-10 focus:outline-none"
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-2.5 text-gray-500 text-sm"
        >
          👁
        </button>
      </div>
    </div>
  );
}
