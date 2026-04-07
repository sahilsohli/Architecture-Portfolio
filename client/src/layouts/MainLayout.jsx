import Navbar from "../components/Navbar";
import SplashCursor from "../ui/effects/SplashCursor";


const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen">

      {/* Background */}
     

      {/* Cursor */}
      <div className="z-50 relative">
        <SplashCursor />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">

        <Navbar />

        <main className="pt-20 px-6">
          {children}
        </main>

      </div>

    </div>
  );
};

export default MainLayout;