import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import PersonalInfo from "./pages/PersonalInfo/PersonalInfo";
import Address from "./pages/Address/Address";
import Employment from "./pages/Employment/Employment";
import Income from "./pages/Income/Income";
import LoanDetails from "./pages/LoanDetails/LoanDetails";
import Documents from "./pages/Documents/Documents";
import Review from "./pages/Review/Review";
import Success from "./pages/Success/Success";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<PersonalInfo />} />
          <Route path="/address" element={<Address />} />
          <Route path="/employment" element={<Employment />} />
          <Route path="/income" element={<Income />} />
          <Route path="/loan-details" element={<LoanDetails />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/review" element={<Review />} />
          <Route path="/success" element={<Success />} />
          </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;