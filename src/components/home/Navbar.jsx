import Container from "./Container";
import Button from "./Button";

export default function Navbar() {
  return (
    <nav className="absolute w-full top-6 z-50">
      <Container>
        <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-3 flex justify-between items-center">
          <h1 className="text-white font-bold text-lg">FlowPay</h1>

          <div className="hidden md:flex gap-6 text-white items-center">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Support</a>
            <a href="#">Log in</a>
            <Button>Get Started</Button>
          </div>
        </div>
      </Container>
    </nav>
  );
}
