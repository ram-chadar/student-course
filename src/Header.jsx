

import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-gray-600 text-white shadow-md py-2 px-6 flex items-center justify-between z-50">
      {/* Left: Logo */}
      <div className="flex items-center">
        <Link to="/" className="text-2xl font-bold text-white">
          StudentCourse
        </Link>
      </div>
      {/* Right: Menu Options */}
      <nav className="flex space-x-6">
        <Link to="/student" className=" text-white hover:font-medium transition">Student</Link>
        <Link to="/course" className="text-white hover:font-medium transition">Course</Link>
      </nav>
    </header>
  );
}

export default Header
