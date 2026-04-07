import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import GooeyNav from "../ui/navigation/GooeyNav";
import GradientText from "../ui/text/GradientText";
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [clickCount, setClickCount] = useState(0);

  const token = localStorage.getItem("token");

  // ================= SECRET ADMIN LOGIN =================
  const handleSecretClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 7) {
      navigate("/secret-login-portal");
      setClickCount(0);
    }

    setTimeout(() => setClickCount(0), 2000);
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminEmail");
    navigate("/");
  };

  // ================= NAV ITEMS =================
  const userItems = [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/projects" },
    { label: "Book", path: "/book" },
  ];

  const adminItems = [
    { label: "Dashboard", path: "/admin-dashboard-control" },
    { label: "Projects", path: "/projects" },
    { label: "Bookings", path: "/admin-bookings" },
    { label: "Add Project", path: "/admin-panel" },
  ];

  const items = token ? adminItems : userItems;

  // ================= ACTIVE TAB DETECTION =================
  const activeIndex = items.findIndex(
    (item) => item.path === location.pathname,
  );

  return (
    <nav className="fixed top-0 left-0 w-full bg-black z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* LOGO */}
        <GradientText
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          animationSpeed={8}
          showBorder={false}
          onClick={handleSecretClick}
          className="text-2xl font-bold cursor-pointer select-none"
        >
          Epic Design
        </GradientText>

        {/* NAVIGATION */}
        <div className="relative overflow-hidden rounded-full">
          {/* clipping wrapper prevents particles leaking */}
          <div className="relative z-10">
            <GooeyNav
              items={items}
              particleCount={12}
              particleDistances={[70, 8]}
              particleR={80}
              initialActiveIndex={activeIndex === -1 ? 0 : activeIndex}
              animationTime={500}
              timeVariance={200}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            />
          </div>
        </div>

        {/* LOGOUT */}
        {token && (
          <button
            onClick={logout}
            className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition focus:outline-none"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
