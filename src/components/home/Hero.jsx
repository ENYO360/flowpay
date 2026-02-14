import Container from "./Container";
import Button from "./Button";
import heroBg from "../../assets/images/heroBg.png"; // 👈 update path to your image

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A1C4E] text-white pt-40 pb-32 text-center">

      {/* 🔥 Radial Glow (Top Right) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_35%,rgba(198,85,80,0.55),transparent_45%)]" />

      {/* 🌫 Abstract Background Image */}
      <img
        src={heroBg}
        alt=""
        className="absolute top-96 left-44 rotate-180 scale-x-[-1] inset-0 w-3/4 object-cover opacity-40 pointer-events-none"
      />

      {/* Optional Bottom Fade (Smooth Edge) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A1C4E] to-transparent" />

      {/* 🧠 Content */}
      <Container className="relative z-10">
        <h1 className="text-5xl md:text-[103px] font-semibold leading-tight">
          
          {/* Gradient Text Only For First Word */}
          <span className="bg-gradient-to-r from-orange-300 to-pink-400 bg-clip-text text-transparent">
            Blockchain
          </span>
          <br />
          Subscriptions <br />
          Made Simple
        </h1>

        <p className="mt-4 md:text-[32px] leading-tight text-lg text-white/90 max-w-2xl mx-auto">
          Automate AVAX & ERC20 recurring <br />
          payments, integrate in minutes.
        </p>

        <div className="mt-10">
          <Button variant="light">Get Started →</Button>
        </div>
      </Container>
    </section>
  );
}
