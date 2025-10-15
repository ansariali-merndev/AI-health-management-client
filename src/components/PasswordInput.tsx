import React, { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

type Props = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const PasswordInput = ({ value, onChange }: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <label
        className="block text-gray-700 font-medium mb-1.5"
        htmlFor="password"
      >
        Password
      </label>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password (min 8 characters)"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 pr-10"
        required
        autoComplete="off"
        value={value}
        id="password"
        name="password"
        onChange={onChange}
      />

      <span
        className="absolute right-2 top-10 cursor-pointer text-gray-500"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? (
          <AiFillEyeInvisible size={20} />
        ) : (
          <AiFillEye size={20} />
        )}
      </span>
    </div>
  );
};
