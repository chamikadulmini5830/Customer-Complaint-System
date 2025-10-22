import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/submit", label: "Submit Complaint" },
    { path: "/complaints", label: "View Complaints" },
  ];

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold tracking-wide">CustomerCare</h1>
        <div className="flex items-center space-x-6">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-gray-200 ${
                location.pathname === link.path ? "font-semibold underline" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/login"
            className="bg-white text-primary font-medium px-4 py-2 rounded-md hover:bg-gray-100"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
