import Container from "./Container";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#0B1C4D] to-purple-700 text-white pt-40 pb-32 text-center relative">
      <Container>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Blockchain <br />
          Subscriptions <br />
          Made Simple
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-xl mx-auto">
          Automate AVAX & ERC20 recurring payments, integrate in minutes.
        </p>

        <div className="mt-8">
          <Button variant="light">Get Started →</Button>
        </div>
      </Container>
    </section>
  );
}
