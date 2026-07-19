import { useNavigate } from "react-router-dom";

import Card from "../../components/common/Card";
import { useLoanApplication } from "../../context/LoanApplicationContext";

function Review() {
  const navigate = useNavigate();

  const { formData } = useLoanApplication();

  const handleSubmit = () => {
    alert("Loan Application Submitted Successfully!");
    navigate("/success");
  };

  return (
    <Card
      title="Review Application"
      subtitle="Please review all your information before submitting."
    >
      <div className="space-y-8">

        {/* Personal Information */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-blue-700">
            Personal Information
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <p><strong>Loan Type:</strong> {formData.loanType}</p>
            <p><strong>First Name:</strong> {formData.firstName}</p>
            <p><strong>Last Name:</strong> {formData.lastName}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Mobile:</strong> {formData.mobile}</p>
          </div>
        </section>

        {/* Address */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-blue-700">
            Address
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <p><strong>House Number:</strong> {formData.houseNumber}</p>
            <p><strong>Street:</strong> {formData.street}</p>
            <p><strong>City:</strong> {formData.city}</p>
            <p><strong>State:</strong> {formData.state}</p>
            <p><strong>Pincode:</strong> {formData.pincode}</p>
            <p><strong>Country:</strong> {formData.country}</p>
          </div>
        </section>

        {/* Employment */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-blue-700">
            Employment
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <p><strong>Employment Type:</strong> {formData.employmentType}</p>

            {formData.employmentType === "salaried" ? (
              <>
                <p><strong>Company:</strong> {formData.companyName}</p>
                <p><strong>Employee ID:</strong> {formData.employeeId}</p>
                <p><strong>Designation:</strong> {formData.designation}</p>
                <p><strong>Experience:</strong> {formData.experience}</p>
                <p><strong>Salary:</strong> {formData.monthlySalary}</p>
              </>
            ) : (
              <>
                <p><strong>Business:</strong> {formData.businessName}</p>
                <p><strong>GST:</strong> {formData.gstNumber}</p>
                <p><strong>PAN:</strong> {formData.businessPan}</p>
                <p><strong>Turnover:</strong> {formData.annualTurnover}</p>
                <p><strong>Years:</strong> {formData.yearsInBusiness}</p>
              </>
            )}
          </div>
        </section>

        {/* Income */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-blue-700">
            Income
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <p><strong>Monthly Income:</strong> {formData.monthlyIncome}</p>
            <p><strong>Other Income:</strong> {formData.otherIncome}</p>
            <p><strong>Existing EMI:</strong> {formData.existingEmi}</p>
            <p><strong>Monthly Expenses:</strong> {formData.monthlyExpenses}</p>
          </div>
        </section>

      </div>

      <div className="mt-10 flex justify-between">
        <button
          type="button"
          onClick={() => navigate("/documents")}
          className="rounded-lg border border-gray-300 px-8 py-3"
        >
          ← Previous
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-lg bg-green-600 px-8 py-3 text-white hover:bg-green-700"
        >
          Submit Application
        </button>
      </div>
    </Card>
  );
}

export default Review;