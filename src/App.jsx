import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BusinessesPage from "./pages/BusinessesPage";
import MotorsPage from "./pages/MotorsPage";
import MaterialHandlingPage from "./pages/MaterialHandlingPage";
import TechnicalServicesPage from "./pages/TechnicalServicesPage";
import PropertiesPage from "./pages/PropertiesPage";
import SustainabilityPage from "./pages/SustainabilityPage";
import NewsPage from "./pages/NewsPage";
import InvestorPage from "./pages/InvestorPage";
import ContactPage from "./pages/ContactPage";
import PaymentPage from "./pages/PaymentPage";
import BookingPage from "./pages/BookingPage";
import ProductsPage from "./pages/ProductsPage";
import AdminPage from "./pages/AdminPage";
import AccountPage from "./pages/AccountPage";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* Account area is restricted — only authenticated admins may view it */
function RequireAdmin({ children }) {
  const authed = sessionStorage.getItem("rtb_admin") === "1";
  return authed ? children : <Navigate to="/rtb-staff-portal" replace />;
}

/* NAV_HEIGHT is 68px — used to offset fixed navbar across all pages */
export const NAV_HEIGHT = 68;

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/businesses" element={<BusinessesPage />} />
          <Route path="/motors" element={<MotorsPage />} />
          <Route path="/material-handling" element={<MaterialHandlingPage />} />
          <Route
            path="/technical-services"
            element={<TechnicalServicesPage />}
          />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/investors" element={<InvestorPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/rtb-staff-portal" element={<AdminPage />} />
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route
            path="/account"
            element={
              <RequireAdmin>
                <AccountPage />
              </RequireAdmin>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollTop />
      <Navbar />
      {/* Skip-to-content link for keyboard / screen reader users */}
      <a
        href="#main-content"
        style={{
          position: "fixed",
          top: "-100%",
          left: "1rem",
          zIndex: 9999,
          background: "#1F3172",
          color: "#fff",
          padding: "0.6rem 1.25rem",
          borderRadius: 6,
          fontWeight: 700,
          fontSize: "0.9rem",
          textDecoration: "none",
          transition: "top 0.2s",
        }}
        onFocus={(e) => (e.target.style.top = "1rem")}
        onBlur={(e) => (e.target.style.top = "-100%")}
      >
        Skip to main content
      </a>
      <main id="main-content" style={{ flex: 1 }} tabIndex={-1}>
        <AnimatedRoutes />
      </main>
      <Footer />
    </Router>
  );
}
