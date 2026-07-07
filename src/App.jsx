import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BusinessesPage from "./pages/BusinessesPage";
import MaterialHandlingPage from "./pages/MaterialHandlingPage";
import TechnicalServicesPage from "./pages/TechnicalServicesPage";
import SustainabilityPage from "./pages/SustainabilityPage";
import NewsPage from "./pages/NewsPage";
import InvestorPage from "./pages/InvestorPage";
import ContactPage from "./pages/ContactPage";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/businesses" element={<BusinessesPage />} />
          <Route path="/material-handling" element={<MaterialHandlingPage />} />
          <Route
            path="/technical-services"
            element={<TechnicalServicesPage />}
          />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/investors" element={<InvestorPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
