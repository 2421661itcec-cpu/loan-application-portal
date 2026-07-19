import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../../components/common/Card";
import FormInput from "../../components/common/FormInput";

import {
  incomeSchema,
  type IncomeFormData,
} from "../../schemas/incomeSchema";

import { useLoanApplication } from "../../context/LoanApplicationContext";

function Income() {
  const navigate = useNavigate();

  const { formData, setFormData } = useLoanApplication();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IncomeFormData>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      monthlyIncome: formData.monthlyIncome,
      otherIncome: formData.otherIncome,
      existingEmi: formData.existingEmi,
      monthlyExpenses: formData.monthlyExpenses,
    },
  });

  useEffect(() => {
    reset({
      monthlyIncome: formData.monthlyIncome,
      otherIncome: formData.otherIncome,
      existingEmi: formData.existingEmi,
      monthlyExpenses: formData.monthlyExpenses,
    });
  }, [formData, reset]);

  const onSubmit = (data: IncomeFormData) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));

    navigate("/loan-details");
  };

  return (
    <Card
      title="Income Details"
      subtitle="Provide your financial information."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInput
            label="Monthly Income"
            placeholder="Enter Monthly Income"
            registration={register("monthlyIncome")}
            error={errors.monthlyIncome}
          />

          <FormInput
            label="Other Income"
            placeholder="Enter Other Income"
            registration={register("otherIncome")}
            error={errors.otherIncome}
          />

          <FormInput
            label="Existing EMI"
            placeholder="Enter Existing EMI"
            registration={register("existingEmi")}
            error={errors.existingEmi}
          />

          <FormInput
            label="Monthly Expenses"
            placeholder="Enter Monthly Expenses"
            registration={register("monthlyExpenses")}
            error={errors.monthlyExpenses}
          />
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:justify-between">
          <button
            type="button"
            onClick={() => navigate("/employment")}
            className="rounded-lg border border-gray-300 px-8 py-3 hover:bg-gray-100 transition"
          >
            ← Previous
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700 transition"
          >
            Next →
          </button>
        </div>
      </form>
    </Card>
  );
}

export default Income;