import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { CustomInput } from "../components/CustomInput";
import { PasswordInput } from "../components/PasswordInput";
import { SubmitBtn } from "../components/SubmitBtn";
import { useState } from "react";
import { AxiosError } from "axios";
import { handleSwal } from "../utils/swal";
import { api } from "../utils/axios";

const initialFormValue = {
  email: "",
  password: "",
  firstname: "",
  lastname: "",
};

export const Register = () => {
  const { userData, isLoaded, setUserData } = useAuthContext();
  const [formData, setFormData] = useState(initialFormValue);
  const [isPending, setIsPending] = useState(false);

  if (isLoaded && userData) {
    return <Navigate to={"/"} />;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsPending(true);
      const res = await api.post("/auth/register", formData);
      const data = res.data;
      if (!data.success) {
        handleSwal("", "error");
        return;
      }
      const { id, email, firstname, lastname } = data.data;
      setUserData({ email, user_id: id, firstname, lastname });
      setFormData(initialFormValue);
    } catch (err) {
      if (err instanceof AxiosError) {
        const msg = err.response?.data?.message;
        handleSwal(msg, "error");
      } else {
        handleSwal("", "error");
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen container mx-auto px-4">
      <div
        className="p-8 w-full max-w-md border border-rose-300 rounded-md"
        style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
      >
        <h2 className="text-center text-lg md:text-2xl font-semibold text-indigo-600">
          Welcome Back to Serena AI
        </h2>
        <p className="text-center text-xs md:text-sm">
          Log in to explore your emotions and discover yourself.
        </p>

        <form className="space-y-4 my-4" onSubmit={handleSubmit}>
          <CustomInput
            label="Firstname"
            value={formData.firstname}
            name="firstname"
            onchange={handleChange}
            placeholder="Enter your first name"
            type="text"
          />
          <CustomInput
            label="Lastname"
            value={formData.lastname}
            name="lastname"
            onchange={handleChange}
            type="text"
            placeholder="Enter your last name"
          />
          <CustomInput
            label="Email"
            value={formData.email}
            name="email"
            onchange={handleChange}
            placeholder="yourname@example.com"
            type="email"
          />
          <PasswordInput value={formData.password} onChange={handleChange} />
          <SubmitBtn isLogin={false} isPending={isPending} />
        </form>
      </div>
    </section>
  );
};
