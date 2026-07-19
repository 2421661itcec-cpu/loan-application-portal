type LoanType = "personal" | "home" | "business";

type LoanTypeSelectorProps = {
  selected: LoanType;
  onSelect: (loan: LoanType) => void;
};

function LoanTypeSelector({
  selected,
  onSelect,
}: LoanTypeSelectorProps) {
  const loanTypes = [
    {
      id: "personal",
      title: "Personal Loan",
      description: "Salary • Education • Travel",
    },
    {
      id: "home",
      title: "Home Loan",
      description: "Buy • Build • Renovate",
    },
    {
      id: "business",
      title: "Business Loan",
      description: "Startup • MSME • Expansion",
    },
  ];

  return (
    <div className="mb-10">
      <h3 className="text-lg font-semibold mb-4">
        Select Loan Type
      </h3>

      <div className="grid grid-cols-3 gap-5">
        {loanTypes.map((loan) => (
          <button
            key={loan.id}
            onClick={() => onSelect(loan.id as LoanType)}
            className={`rounded-xl border-2 p-6 transition ${
              selected === loan.id
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200 hover:border-blue-400"
            }`}
          >
            <h4 className="font-bold">
              {loan.title}
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              {loan.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default LoanTypeSelector;