import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../../components/common/Card";
import LoanTypeSelector from "../../components/loan/LoanTypeSelector";
import FormInput from "../../components/common/FormInput";

import { personalInfoSchema } from "../../schemas/personalInfoSchema";
import type { PersonalInfoFormData } from "../../schemas/personalInfoSchema";

import { useLoanApplication } from "../../context/LoanApplicationContext";

function PersonalInfo() {
  const navigate = useNavigate();

  const { formData, setFormData } = useLoanApplication();

  const [selectedLoan, setSelectedLoan] = useState(formData.loanType);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      loanType: selectedLoan,
    }));
  }, [selectedLoan, setFormData]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      mobile: formData.mobile,
    },
  });

  const onSubmit = (data: PersonalInfoFormData) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
      loanType: selectedLoan,
    }));

    navigate("/address");
  };

  return (
    <Card
      title="Personal Information"
      subtitle="Fill in your personal details."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <LoanTypeSelector
          selected={selectedLoan}
          onSelect={setSelectedLoan}
        />

        <p className="mb-6 font-medium text-blue-700">
          Selected Loan:
          <span className="ml-2 capitalize">{selectedLoan}</span>
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInput
            label="First Name"
            placeholder="Enter First Name"
            registration={register("firstName")}
            error={errors.firstName}
          />

          <FormInput
            label="Last Name"
            placeholder="Enter Last Name"
            registration={register("lastName")}
            error={errors.lastName}
          />

          <FormInput
            label="Email"
            type="email"
            placeholder="Enter Email"
            registration={register("email")}
            error={errors.email}
          />

          <FormInput
            label="Mobile Number"
            placeholder="Enter Mobile Number"
            registration={register("mobile")}
            error={errors.mobile}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-lg border border-gray-300 px-8 py-3 text-gray-400"
          >
            Previous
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

export default PersonalInfo;