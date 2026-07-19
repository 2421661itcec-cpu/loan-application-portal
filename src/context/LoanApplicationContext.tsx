import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import type { ReactNode } from "react";
  
  export type LoanType = "personal" | "home" | "business";
  export type EmploymentType = "salaried" | "selfEmployed";
  
  export interface LoanApplicationData {
    // =========================
    // Personal Information
    // =========================
    loanType: LoanType;
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
  
    // =========================
    // Address
    // =========================
    houseNumber: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  
    // =========================
    // Employment
    // =========================
    employmentType: EmploymentType;
  
    companyName: string;
    employeeId: string;
    designation: string;
    experience: string;
    monthlySalary: string;
  
    businessName: string;
    gstNumber: string;
    businessPan: string;
    annualTurnover: string;
    yearsInBusiness: string;
  
    // =========================
    // Income
    // =========================
    monthlyIncome: string;
    otherIncome: string;
    existingEmi: string;
    monthlyExpenses: string;

    // =========================
// Documents
// =========================
panCard: File | null;
aadhaarCard: File | null;
salarySlip: File | null;
bankStatement: File | null;
  }
  
  interface LoanApplicationContextType {
    formData: LoanApplicationData;
    setFormData: React.Dispatch<
      React.SetStateAction<LoanApplicationData>
    >;
  }
  
  const LoanApplicationContext =
    createContext<LoanApplicationContextType | undefined>(
      undefined
    );
  
  const defaultData: LoanApplicationData = {
    // =========================
    // Personal Information
    // =========================
    loanType: "personal",
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
  
    // =========================
    // Address
    // =========================
    houseNumber: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
  
    // =========================
    // Employment
    // =========================
    employmentType: "salaried",
  
    companyName: "",
    employeeId: "",
    designation: "",
    experience: "",
    monthlySalary: "",
  
    businessName: "",
    gstNumber: "",
    businessPan: "",
    annualTurnover: "",
    yearsInBusiness: "",
  
    // =========================
    // Income
    // =========================
    monthlyIncome: "",
    otherIncome: "",
    existingEmi: "",
    monthlyExpenses: "",

    // =========================
// Documents
// =========================
panCard: null,
aadhaarCard: null,
salarySlip: null,
bankStatement: null,
  };
  
  export function LoanApplicationProvider({
    children,
  }: {
    children: ReactNode;
  }) {
    const [formData, setFormData] = useState<LoanApplicationData>(() => {
      const saved = localStorage.getItem("loanApplication");
  
      return saved ? JSON.parse(saved) : defaultData;
    });
  
    useEffect(() => {
      localStorage.setItem(
        "loanApplication",
        JSON.stringify(formData)
      );
    }, [formData]);
  
    return (
      <LoanApplicationContext.Provider
        value={{
          formData,
          setFormData,
        }}
      >
        {children}
      </LoanApplicationContext.Provider>
    );
  }
  
  export function useLoanApplication() {
    const context = useContext(LoanApplicationContext);
  
    if (!context) {
      throw new Error(
        "useLoanApplication must be used inside LoanApplicationProvider"
      );
    }
  
    return context;
  }