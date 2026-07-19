import { useNavigate } from "react-router-dom";

import Card from "../../components/common/Card";

function Documents() {
  const navigate = useNavigate();

  return (
    <Card
      title="Upload Documents"
      subtitle="Upload the required documents."
    >
      <form>
        <div className="space-y-6">

          <div>
            <label className="block mb-2 font-medium">
              PAN Card
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Aadhaar Card
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Salary Slip
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Bank Statement
            </label>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

        </div>

        <div className="mt-10 flex justify-between">
          <button
            type="button"
            onClick={() => navigate("/loan-details")}
            className="rounded-lg border px-8 py-3"
          >
            ← Previous
          </button>

          <button
            type="button"
            onClick={() => navigate("/review")}
            className="rounded-lg bg-blue-600 px-8 py-3 text-white"
          >
            Next →
          </button>
        </div>
      </form>
    </Card>
  );
}

export default Documents;