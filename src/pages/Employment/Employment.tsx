import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../../components/common/Card";
import FormInput from "../../components/common/FormInput";

import {
  employmentSchema,
  type EmploymentFormData,
} from "../../schemas/employmentSchema";

import { useLoanApplication } from "../../context/LoanApplicationContext";

function Employment() {
  const navigate = useNavigate();

  const { formData, setFormData } = useLoanApplication();

  const [employmentType, setEmploymentType] = useState(
    formData.employmentType
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EmploymentFormData>({
    resolver: zodResolver(employmentSchema),

    defaultValues: {
      employmentType: formData.employmentType,

      companyName: formData.companyName,
      employeeId: formData.employeeId,
      designation: formData.designation,
      experience: formData.experience,
      monthlySalary: formData.monthlySalary,

      businessName: formData.businessName,
      gstNumber: formData.gstNumber,
      businessPan: formData.businessPan,
      annualTurnover: formData.annualTurnover,
      yearsInBusiness: formData.yearsInBusiness,
    },
  });

  useEffect(() => {
    reset({
      employmentType: formData.employmentType,

      companyName: formData.companyName,
      employeeId: formData.employeeId,
      designation: formData.designation,
      experience: formData.experience,
      monthlySalary: formData.monthlySalary,

      businessName: formData.businessName,
      gstNumber: formData.gstNumber,
      businessPan: formData.businessPan,
      annualTurnover: formData.annualTurnover,
      yearsInBusiness: formData.yearsInBusiness,
    });

    setValue("employmentType", formData.employmentType);
  }, [formData, reset, setValue]);

  const onSubmit = (data: EmploymentFormData) => {
    console.log("Submitted", data);

    setFormData((prev) => ({
      ...prev,
      ...data,
      employmentType,
    }));

    navigate("/income");
  };

  return (
    <Card
      title="Employment Details"
      subtitle="Tell us about your employment."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Hidden field required for React Hook Form */}
        <input
          type="hidden"
          {...register("employmentType")}
        />

        <div className="mb-8">
          <h3 className="mb-4 text-lg font-semibold">
            Employment Type
          </h3>

          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => {
                setEmploymentType("salaried");
                setValue("employmentType", "salaried");
              }}
              className={`rounded-lg border px-6 py-3 ${
                employmentType === "salaried"
                  ? "border-blue-600 bg-blue-50"
                  : ""
              }`}
            >
              Salaried
            </button>

            <button
              type="button"
              onClick={() => {
                setEmploymentType("selfEmployed");
                setValue("employmentType", "selfEmployed");
              }}
              className={`rounded-lg border px-6 py-3 ${
                employmentType === "selfEmployed"
                  ? "border-blue-600 bg-blue-50"
                  : ""
              }`}
            >
              Self Employed
            </button>
          </div>
        </div>

        {employmentType === "salaried" && (
          <div className="grid grid-cols-2 gap-6">
            <FormInput
              label="Company Name"
              registration={register("companyName")}
              error={errors.companyName}
            />

            <FormInput
              label="Employee ID"
              registration={register("employeeId")}
              error={errors.employeeId}
            />

            <FormInput
              label="Designation"
              registration={register("designation")}
              error={errors.designation}
            />

            <FormInput
              label="Experience"
              registration={register("experience")}
              error={errors.experience}
            />

            <FormInput
              label="Monthly Salary"
              registration={register("monthlySalary")}
              error={errors.monthlySalary}
            />
          </div>
        )}

        {employmentType === "selfEmployed" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FormInput
              label="Business Name"
              registration={register("businessName")}
              error={errors.businessName}
            />

            <FormInput
              label="GST Number"
              registration={register("gstNumber")}
              error={errors.gstNumber}
            />

            <FormInput
              label="Business PAN"
              registration={register("businessPan")}
              error={errors.businessPan}
            />

            <FormInput
              label="Annual Turnover"
              registration={register("annualTurnover")}
              error={errors.annualTurnover}
            />

            <FormInput
              label="Years in Business"
              registration={register("yearsInBusiness")}
              error={errors.yearsInBusiness}
            />
          </div>
        )}

<div className="mt-10 flex flex-col gap-4 md:flex-row md:justify-between">
          <button
            type="button"
            onClick={() => navigate("/address")}
            className="rounded-lg border px-8 py-3"
          >
            ← Previous
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-8 py-3 text-white"
          >
            Next →
          </button>
        </div>
      </form>
    </Card>
  );
}

export default Employment;