import Container from "./Container";
import Button from "./Button";

export default function CTASection() {
  return (
    <section className="bg-gradient-to-r from-red-500 to-orange-400 py-20">
      <Container>
        <div className="bg-transparent text-white max-w-xl">
          <h2 className="text-3xl font-bold mb-6">
            Join Us in Transforming Revenue-Based Funding
          </h2>

          <input
            type="email"
            placeholder="yourmail@gmail.com"
            className="w-full p-3 rounded-lg text-black mb-4"
          />

          <Button variant="light">Join Waitlist</Button>
        </div>
      </Container>
    </section>
  );
}
