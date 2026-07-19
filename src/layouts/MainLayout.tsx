import { Outlet, useLocation, Link } from "react-router-dom";
import { loanSteps } from "../constants/loanSteps";

function MainLayout() {
  const location = useLocation();

  const currentIndex = loanSteps.findIndex(
    (step) => step.path === location.pathname
  );

  const currentStep = currentIndex === -1 ? 1 : currentIndex + 1;

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Loan Application Portal
            </h1>

            <p className="text-sm text-gray-500">
              Multi Step Loan Application
            </p>
          </div>

          <div className="text-left md:text-right">
            <p className="text-sm text-gray-500">Step</p>

            <h2 className="text-2xl font-bold">
              {currentStep} / {loanSteps.length}
            </h2>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 p-4 md:p-6 lg:flex-row lg:p-8">
        {/* Sidebar */}
        <aside className="w-full rounded-2xl bg-white p-6 shadow lg:w-72">
          <h2 className="mb-2 text-2xl font-bold text-blue-700">
            Loan Application
          </h2>

          <p className="mb-8 text-gray-500">
            Complete all {loanSteps.length} steps
          </p>

          <div className="space-y-5">
            {loanSteps.map((step) => {
              const active = currentStep === step.number;

              const completed =
                currentStep > step.number ||
                (currentStep === loanSteps.length &&
                  step.number === loanSteps.length);

              return (
                <Link
                  key={step.number}
                  to={completed || active ? step.path : "#"}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold transition md:h-12 md:w-12 ${
                      active
                        ? "bg-blue-600 text-white"
                        : completed
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {completed ? "✓" : step.number}
                  </div>

                  <span
                    className={`font-medium transition ${
                      active
                        ? "text-blue-700"
                        : completed
                        ? "text-green-700"
                        : "text-gray-700"
                    }`}
                  >
                    {step.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Page Content */}
        <main className="w-full flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;