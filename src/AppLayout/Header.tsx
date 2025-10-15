import logo from "../assets/logo2.png";
import { useState } from "react";
import { FaChevronDown, FaUserCircle } from "react-icons/fa";
import { api } from "../utils/axios";
import { useAuthContext } from "../context/AuthContext";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setUserData, userData } = useAuthContext();

  const handleLogout = async () => {
    await api.get("/auth/logout");
    setUserData(null);
  };

  return (
    <header className="h-[12vh] bg-white shadow-md px-4">
      <div className="flex items-center justify-between container mx-auto h-full">
        <div className="flex items-center gap-2 pb-0.5">
          <img src={logo} alt="Logo" className="w-10 h-10" />
          <span className="text-2xl font-bold text-blue-600">Serena AI</span>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-full transition"
          >
            <FaUserCircle className="text-blue-500 text-3xl" />
            <span className="font-medium text-gray-700">
              {userData?.firstname}
            </span>
            <FaChevronDown
              className={`text-gray-500 text-sm transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg border border-gray-100 p-4 z-50">
              <div className="flex items-center gap-3 mb-3">
                <FaUserCircle className="text-blue-500 text-4xl" />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {userData?.firstname} {userData?.lastname}
                  </h4>
                  <p className="text-sm text-gray-500">{userData?.email}</p>
                </div>
              </div>
              <hr className="my-2" />
              <button className="w-full text-left text-sm text-gray-600 hover:text-blue-600 py-1 cursor-pointer">
                Dashboard
              </button>
              <button className="w-full text-left text-sm text-gray-600 hover:text-blue-600 py-1 cursor-pointer">
                Update Profile
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left text-sm text-red-500 hover:text-red-600 py-1 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
