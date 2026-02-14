import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "./Button";
import Logo from "../../assets/images/flowpay-logo.png";

export default function Navbar() {
  return (
    <nav className="absolute w-full top-6 z-50">
      <Container>
        <div className="bg-white/50 backdrop-blur-md rounded-full px-8 py-2 flex justify-between items-center">
          <img src={Logo} alt="flopay logo" className="w-20" />

          <div className="hidden md:flex gap-6 text-white items-center">
            <Link className="hover:text-accentt" to="/">Home</Link>
            <Link className="hover:text-accentt" to="/about">About</Link>
            <Link className="hover:text-accentt" to="/contact">Support</Link>
            <Link className="hover:text-accentt" to="/login">Log in</Link>
            <Link to="/signup">
              <Button onClick={() => window.location.href = '/signup'}>Get Started</Button>
            </Link>
          </div>
        </div>
      </Container>
    </nav>
  );
}
