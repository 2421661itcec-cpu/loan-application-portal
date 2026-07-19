import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../../components/common/Card";
import FormInput from "../../components/common/FormInput";

import {
  addressSchema,
  type AddressFormData,
} from "../../schemas/addressSchema";

import { useLoanApplication } from "../../context/LoanApplicationContext";

function Address() {
  const navigate = useNavigate();

  const { formData, setFormData } = useLoanApplication();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      houseNumber: formData.houseNumber,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      country: formData.country,
    },
  });

  useEffect(() => {
    reset({
      houseNumber: formData.houseNumber,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      country: formData.country,
    });
  }, [formData, reset]);

  const onSubmit = (data: AddressFormData) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));

    navigate("/employment");
  };

  return (
    <Card
      title="Address Details"
      subtitle="Tell us where you currently live."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInput
            label="House Number"
            placeholder="Enter House Number"
            registration={register("houseNumber")}
            error={errors.houseNumber}
          />

          <FormInput
            label="Street"
            placeholder="Enter Street"
            registration={register("street")}
            error={errors.street}
          />

          <FormInput
            label="City"
            placeholder="Enter City"
            registration={register("city")}
            error={errors.city}
          />

          <FormInput
            label="State"
            placeholder="Enter State"
            registration={register("state")}
            error={errors.state}
          />

          <FormInput
            label="Pincode"
            placeholder="Enter Pincode"
            registration={register("pincode")}
            error={errors.pincode}
          />

          <FormInput
            label="Country"
            placeholder="Enter Country"
            registration={register("country")}
            error={errors.country}
          />
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg border border-gray-300 px-8 py-3 hover:bg-gray-100 transition"
          >
            ← Previous
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-8 py-3 text-white transition hover:bg-blue-700"
          >
            Next →
          </button>
        </div>
      </form>
    </Card>
  );
}

export default Address;