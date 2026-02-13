import Container from "./Container";

export default function TrustedSection() {
  return (
    <section className="bg-primary text-white py-20">
      <Container>
        <div className="border border-white/40 p-8 max-w-lg">
          <h3 className="text-xl font-semibold">
            Trusted by 200,000+ businesses
          </h3>
          <p className="text-gray-300 mt-2">
            Thousands of organizations grow with FlowPay.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {["Global Brand", "Organizations", "Global Brand"].map(
            (item, index) => (
              <div
                key={index}
                className="bg-white text-primary p-8 rounded-xl text-center shadow-lg"
              >
                <h4 className="font-semibold">
                  FlowPay for {item}
                </h4>
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  );
}
