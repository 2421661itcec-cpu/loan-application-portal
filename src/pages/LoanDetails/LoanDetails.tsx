import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Card from "../../components/common/Card";
import FormInput from "../../components/common/FormInput";

import {
  loanDetailsSchema,
  type LoanDetailsFormData,
} from "../../schemas/loanDetailsSchema";

function LoanDetails() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoanDetailsFormData>({
    resolver: zodResolver(loanDetailsSchema),
  });

  const onSubmit = () => {
    navigate("/documents");
  };

  return (
    <Card
      title="Loan Details"
      subtitle="Tell us about your loan."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInput
            label="Loan Amount"
            placeholder="Enter Loan Amount"
            registration={register("loanAmount")}
            error={errors.loanAmount}
          />

          <FormInput
            label="Loan Tenure"
            placeholder="Enter Loan Tenure"
            registration={register("loanTenure")}
            error={errors.loanTenure}
          />

          <FormInput
            label="Purpose of Loan"
            placeholder="Home / Business / Education"
            registration={register("loanPurpose")}
            error={errors.loanPurpose}
          />

          <FormInput
            label="Preferred EMI"
            placeholder="Enter Preferred EMI"
            registration={register("preferredEmi")}
            error={errors.preferredEmi}
          />
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:justify-between">
          <button
            type="button"
            onClick={() => navigate("/income")}
            className="rounded-lg border border-gray-300 px-8 py-3"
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

export default LoanDetails;