import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    navigate("/profile");
  };

  const fields = [
    {
      label: "Full Name",
      name: "fullName",
      type: "text",
      placeholder: "Marry Doe",
      required: true,
    },
    {
      label: "Phone number",
      name: "phone",
      type: "tel",
      placeholder: "Marry Doe",
      required: true,
    },
    {
      label: "Email address",
      name: "email",
      type: "email",
      placeholder: "Marry Doe",
      required: true,
    },
    {
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "Marry Doe",
      required: true,
    },
    {
      label: "Company name",
      name: "company",
      type: "text",
      placeholder: "Marry Doe",
      required: false,
    },
  ];

  return (
    <MobileLayout>
      <div className="pt-8 min-h-screen flex flex-col">

        {/* Title */}
        <h1 className="text-[30px] leading-[38px] font-bold text-[#1D2226]">
          Create your
          <br />
          PopX account
        </h1>

        {/* Form */}
        <div className="mt-8 flex flex-col gap-5">

          {fields.map((field) => (
            <div key={field.name} className="relative">

              <label className="absolute -top-[10px] left-3 bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF] font-medium z-10">
                {field.label}
                {field.required && (
                  <span className="text-red-500">*</span>
                )}
              </label>

              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                className="w-full h-[52px] border border-[#CBCBCB] rounded-md px-4 text-[15px] outline-none bg-transparent"
              />

            </div>
          ))}

          {/* Agency */}
          <div className="mt-1">

            <p className="text-[14px] font-medium text-[#1D2226] mb-3">
              Are you an Agency?
              <span className="text-red-500">*</span>
            </p>

            <div className="flex items-center gap-7">

              {/* Yes */}
              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={form.isAgency === "yes"}
                  onChange={handleChange}
                  className="hidden"
                />

                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    form.isAgency === "yes"
                      ? "border-[#6C25FF]"
                      : "border-[#CBCBCB]"
                  }`}
                >
                  {form.isAgency === "yes" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#6C25FF]" />
                  )}
                </div>

                <span className="text-[15px] text-[#1D2226]">
                  Yes
                </span>

              </label>

              {/* No */}
              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={form.isAgency === "no"}
                  onChange={handleChange}
                  className="hidden"
                />

                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    form.isAgency === "no"
                      ? "border-[#6C25FF]"
                      : "border-[#CBCBCB]"
                  }`}
                >
                  {form.isAgency === "no" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-[#6C25FF]" />
                  )}
                </div>

                <span className="text-[15px] text-[#1D2226]">
                  No
                </span>

              </label>

            </div>

          </div>

        </div>

        {/* Button */}
        <div className="mt-auto pb-8">

          <button
            onClick={handleSubmit}
            className="w-full h-[52px] rounded-md bg-[#6C25FF] text-white font-semibold text-[16px]"
          >
            Create Account
          </button>

          <p className="text-center text-[15px] text-[#6B7280] mt-5">
  Already have an account?{" "}
  
  <span
    onClick={() => navigate("/login")}
    className="text-[#6C25FF] font-semibold cursor-pointer"
  >
    Login
  </span>

</p>

        </div>

      </div>
    </MobileLayout>
  );
};

export default Register;