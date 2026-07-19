import { loanSteps } from "../../constants/loanSteps";

function SidebarStepper() {
  return (
    <aside className="w-72 bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold text-blue-700 mb-1">
        Loan Application
      </h2>

      <p className="text-gray-500 text-sm mb-8">
        Complete all 8 steps
      </p>

      <div className="space-y-5">

        {loanSteps.map((step, index) => (

          <div
            key={step.number}
            className="flex items-center gap-4"
          >

            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                index === 0
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {step.number}
            </div>

            <div>
              <p className="font-medium">
                {step.title}
              </p>
            </div>

          </div>

        ))}

      </div>

    </aside>
  );
}

export default SidebarStepper;