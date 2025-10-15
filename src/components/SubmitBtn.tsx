import { useNavigate } from "react-router-dom";

type Props = {
  isLogin: boolean;
  isPending: boolean;
};

export const SubmitBtn = ({ isLogin, isPending }: Props) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    if (isLogin) {
      navigate("/register");
    } else {
      navigate("/login");
    }
  };

  return (
    <div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition duration-200 cursor-pointer disabled:cursor-not-allowed disabled:bg-sky-600"
      >
        Submit
      </button>
      <p className="text-xs md:text-sm text-center">
        {isLogin ? "Don't" : "Already"} have an account?{" "}
        <span
          onClick={handleNavigate}
          className="text-blue-600 font-semibold cursor-pointer"
        >
          {isLogin ? "Create Account" : "Sign In"}
        </span>
      </p>
    </div>
  );
};
