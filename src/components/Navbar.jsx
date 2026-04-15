import { Link } from "react-router-dom";
import { NAV_LINKS } from "../data/data";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>ZAMZAM</h2>

      <div>
        {NAV_LINKS.map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}