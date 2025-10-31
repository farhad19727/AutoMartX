import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

// Components
import Nav from "./Components/Nav/Nav";
import Footer from "./Components/Footer/Footer";

// Pages
import Index from "./Components/Pages/Index";
import Inventory from "./Components/Pages/Inventory";
import Blog from "./Components/Pages/Blog";
import Contact from "./Components/Pages/Contact";
import Faq from "./Components/Pages/Faq";
import CompareCars from "./Components/Pages/CompareCars";
import CarDetails from "./Components/Pages/CarDetails";
import Sell from "./Components/Pages/Sell";
import Career from "./Components/Pages/Career";
import MeetTheTeam from "./Components/Pages/MeetTheTeam";
import JobDetail from "./Components/Pages/JobDetail";
import ApplyForm from "./Components/Pages/ApplyForm";
import SignIn from "./Components/Pages/SignIn";
import SignUp from "./Components/Pages/SignUp";
import Elev8Finance from "./Components/Pages/Elev8Finance";
import NewsAndEvents from "./Components/Pages/NewsAndEvents";
import WhyChooseAutoMartX from "./Components/Pages/WhyChooseAutoMartX";
import ReserveNow from "./Components/Pages/ReserveNow"; // ✅ Import ReserveNow page

function AppContent() {
  const location = useLocation();
  const hideFooterRoutes = ["/signin", "/signup"];
  const shouldShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/compare-car" element={<CompareCars />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/career" element={<Career />} />
        <Route path="/career/apply/:id" element={<JobDetail />} />
        <Route path="/career/apply/:id/form" element={<ApplyForm />} />
        <Route path="/meet-the-team" element={<MeetTheTeam />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/car/:brand/:slug" element={<CarDetails />} />
        <Route path="/reservenow/:brand/:slug" element={<ReserveNow />} /> {/* ✅ Correct route */}
        <Route path="/finance" element={<Elev8Finance />} />
        <Route path="/news" element={<NewsAndEvents />} />
        <Route path="/why-us" element={<WhyChooseAutoMartX />} />
      </Routes>
      {shouldShowFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
