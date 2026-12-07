
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">MyPortfolio</Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
