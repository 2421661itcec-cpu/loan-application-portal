import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import SidebarStepper from "../components/stepper/SidebarStepper";

import PersonalInfo from "../pages/PersonalInfo/PersonalInfo";
import Address from "../pages/Address/Address";
import Employment from "../pages/Employment/Employment";
import Income from "../pages/Income/Income";
import LoanDetails from "../pages/LoanDetails/LoanDetails";
import Documents from "../pages/Documents/Documents";
import Review from "../pages/Review/Review";
import Success from "../pages/Success/Success";

function AppRouter() {
  return (
    <BrowserRouter>
      <Route element={<MainLayout />}>

        <div className="flex gap-8 items-start">

          <SidebarStepper />

          <div className="flex-1">

            <Routes>
              <Route path="/" element={<PersonalInfo />} />
              <Route path="/address" element={<Address />} />
              <Route path="/employment" element={<Employment />} />
              <Route path="/income" element={<Income />} />
              <Route path="/loan-details" element={<LoanDetails />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/review" element={<Review />} />
              <Route path="/success" element={<Success />} />
            </Routes>

          </div>

        </div>

        </Route>
    </BrowserRouter>
  );
}

export default AppRouter;