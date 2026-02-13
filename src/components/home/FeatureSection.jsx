import Container from "./Container";

export default function FeatureSection() {
  return (
    <section className="bg-gray-100 py-20">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Simple, easy payments
            </h2>
            <p className="text-gray-600">
              Building a business is hard. Getting paid shouldn’t be.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              Delight customers with a seamless payments experience
            </h3>
            <p className="text-gray-600 mb-6">
              Give your customers the gift of modern, frictionless payments.
            </p>

            <h3 className="text-xl font-semibold mb-3">
              Enjoy phenomenal transaction success rates
            </h3>
            <p className="text-gray-600">
              We automatically route payments through optimal channels.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}
