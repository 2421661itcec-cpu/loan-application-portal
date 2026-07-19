type InputProps = {
    label: string;
    type?: string;
    placeholder?: string;
  };
  
  function Input({
    label,
    type = "text",
    placeholder,
  }: InputProps) {
    return (
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-700">
          {label}
        </label>
  
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
        />
      </div>
    );
  }
  
  export default Input;