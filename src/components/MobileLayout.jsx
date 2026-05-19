const MobileLayout = ({ children }) => {
  return (
    <div className="bg-[#F7F8F9] min-h-screen w-full flex justify-center">
      
      <div className="w-full max-w-[420px] min-h-screen bg-[#F7F8F9] px-5">
        {children}
      </div>

    </div>
  );
};

export default MobileLayout;