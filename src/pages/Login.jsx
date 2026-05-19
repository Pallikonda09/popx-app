import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      navigate("/profile");
    }
  };

  return (
    <MobileLayout>
      <div className="pt-10">

        <h1 className="text-[30px] leading-[36px] font-bold text-[#1D2226]">
          Signin to your
          <br />
          PopX account
        </h1>

        <p className="text-[#919191] text-[18px] leading-[26px] mt-3">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="mt-8 flex flex-col gap-5">

          {/* Email */}
          <div className="relative">
            <label className="absolute -top-[10px] left-3 bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF] font-medium z-10">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[52px] border border-[#CBCBCB] rounded-md px-4 text-[15px] outline-none bg-transparent"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-[10px] left-3 bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF] font-medium z-10">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[52px] border border-[#CBCBCB] rounded-md px-4 text-[15px] outline-none bg-transparent"
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={!email || !password}
            className={`w-full h-[52px] rounded-md text-white font-semibold text-[16px] mt-1 transition-all duration-200 ${
              email && password
                ? "bg-[#6C25FF]"
                : "bg-[#CBCBCB]"
            }`}
          >
            Login
          </button>

        </div>
      </div>
    </MobileLayout>
  );
};

export default Login;