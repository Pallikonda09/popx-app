import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="flex flex-col justify-end min-h-screen pb-10">
        
        <div className="mb-9">
          <h1 className="text-[32px] font-bold text-[#1D2226] leading-[40px]">
            Welcome to PopX
          </h1>

          <p className="text-[#919191] text-[18px] leading-[26px] mt-2">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>
        </div>

        <div className="flex flex-col gap-3">
          
          <button
            onClick={() => navigate("/register")}
            className="w-full h-[52px] rounded-lg bg-[#6C25FF] text-white font-semibold text-[16px]"
          >
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full h-[52px] rounded-lg bg-[#cebafb] text-[#1D2226] font-semibold text-[16px]"
          >
            Already Registered? Login
          </button>

        </div>
      </div>
    </MobileLayout>
  );
};

export default Welcome;