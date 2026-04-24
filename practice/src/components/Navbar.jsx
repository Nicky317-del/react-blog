import { Link } from "react-router-dom";
import "../styles/global.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <Link to="/">Snacks</Link>
      <Link to="/students">Students</Link>
      <Link to="/create">Create Student</Link>
    </div>
  );
};

export default Navbar;