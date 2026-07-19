import { type FieldError, type UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
  label: string;
  placeholder?: string;
  type?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
};

function FormInput({
  label,
  placeholder,
  type = "text",
  registration,
  error,
}: FormInputProps) {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        {...registration}
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-xl border px-4 py-3 outline-none transition ${
          error
            ? "border-red-500"
            : "border-gray-300 focus:border-blue-600"
        }`}
      />

      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormInput;