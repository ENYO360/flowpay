import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-16">
      <Container>
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <h2 className="text-3xl font-bold">FlowPay</h2>

          <div className="flex gap-12">
            <div>
              <h4 className="font-semibold mb-3">Home</h4>
              <p className="text-gray-600">Features</p>
              <p className="text-gray-600">How It Works</p>
              <p className="text-gray-600">FAQs</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">About</h4>
              <p className="text-gray-600">Blog</p>
              <p className="text-gray-600">Contact</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
