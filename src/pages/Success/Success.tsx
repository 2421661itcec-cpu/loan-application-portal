import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Card from "../../components/common/Card";

function Success() {
  const navigate = useNavigate();

  const applicationId =
    "LN-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <Card
      title="Application Submitted"
      subtitle="Your loan application has been received successfully."
    >
      <div className="flex flex-col items-center py-10">

        <CheckCircle
          size={90}
          className="text-green-500 mb-6"
        />

        <h2 className="text-3xl font-bold text-green-600">
          Congratulations!
        </h2>

        <p className="mt-4 text-gray-600 text-center max-w-lg">
          Your loan application has been submitted successfully.
          Our loan officer will review your application and contact
          you within <strong>24-48 hours.</strong>
        </p>

        <div className="mt-8 rounded-xl bg-slate-100 px-8 py-5 text-center shadow-sm">
          <p className="text-gray-500 text-sm">
            Application Reference Number
          </p>

          <h3 className="mt-2 text-2xl font-bold text-blue-700">
            {applicationId}
          </h3>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 rounded-xl bg-blue-600 px-8 py-4 text-white transition hover:bg-blue-700"
        >
          Start New Application
        </button>

      </div>
    </Card>
  );
}

export default Success;