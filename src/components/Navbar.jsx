import { useNavigate } from "react-router-dom";
import PillNav from "./PillNav/PillNav";
import logo from "../assets/book-svgrepo-com.svg";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Books", href: "/books" },
    { label: "Borrow", href: "/borrow" },
    user
      ? { label: "Profile", href: "/profile" }
      : { label: "Login", href: "/login" },
  ];

  return (
    <div className="flex justify-center items-center gap-4">
      <PillNav
        logo={logo}
        logoAlt="Company Logo"
        items={navItems}
        activeHref="/"
        className="custom-nav"
        ease="power2.easeOut"
        baseColor="#000000"
        pillColor="#ffffff"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#000000"
      />

      {/* Logout button only shows when `user` exists */}
      {user && (
        <button onClick={handleLogout} className="btn btn-outline btn-sm ml-4">
          Logout
        </button>
      )}
    </div>
  );
};

export default Navbar;
