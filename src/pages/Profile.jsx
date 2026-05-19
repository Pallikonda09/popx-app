import MobileLayout from "../components/MobileLayout";
import { Camera, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <MobileLayout>
      <div className="min-h-screen bg-[#F7F8F9]">

        {/* Header */}
        <div className="bg-white px-5 py-5 shadow-sm flex items-center gap-4">

          <button
            onClick={() => navigate(-1)}
            className="text-[#1D2226]"
          >
            <ArrowLeft size={22} />
          </button>

          <h1 className="text-[18px] font-medium text-[#1D2226]">
            Account Settings
          </h1>

        </div>

        {/* Profile Section */}
        <div className="px-5 py-7">

          <div className="flex items-start gap-5">

            {/* Image */}
            <div className="relative">

              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="profile"
                className="w-[76px] h-[76px] rounded-full object-cover"
              />

              {/* Camera Icon */}
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#6C25FF] flex items-center justify-center">
                <Camera size={14} color="white" />
              </div>

            </div>

            {/* User Info */}
            <div>

              <h2 className="text-[16px] font-semibold text-[#1D2226]">
                {user?.fullName || "Marry Doe"}
              </h2>

              <p className="text-[14px] text-[#1D2226] mt-1">
                {user?.email || "marrydoe@gmail.com"}
              </p>

            </div>

          </div>

          {/* Description */}
          <p className="text-[14px] leading-[22px] text-[#1D2226] mt-7">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          {/* Divider */}
          <div className="border-b border-dashed border-[#CBCBCB] mt-7"></div>

        </div>

      </div>
    </MobileLayout>
  );
};

export default Profile;