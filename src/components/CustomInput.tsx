import type React from "react";

type Props = {
  type: string;
  placeholder: string;
  value: string;
  onchange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  name: string;
};

export const CustomInput = ({
  type,
  placeholder,
  value,
  onchange,
  label,
  name,
}: Props) => {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1.5" htmlFor={name}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
        required
        autoComplete="off"
        value={value}
        id={name}
        name={name}
        onChange={onchange}
      />
    </div>
  );
};
