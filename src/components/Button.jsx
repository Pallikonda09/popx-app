const InputField = ({
  label,
  type,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="mt-5">
      <label className="text-[#6C25FF] text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 mt-1 outline-none"
      />
    </div>
  );
};

export default InputField;