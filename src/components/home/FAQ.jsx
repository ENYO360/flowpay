import { useState } from "react";
import Container from "./Container";

export default function FAQ() {
  const faqs = [
    "What is FlowPay?",
    "What problem does FlowPay solve?",
    "How do I connect and pay seamlessly?",
    "What are the key features of FlowPay?",
    "Why build on Avalanche?",
    "How can investors participate in FlowPay?",
  ];

  const [active, setActive] = useState(null);

  return (
    <section className="bg-primary py-20 text-white">
      <Container>
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((q, index) => (
          <div
            key={index}
            onClick={() =>
              setActive(active === index ? null : index)
            }
            className="bg-gradient-to-r from-purple-900 to-blue-900 p-5 rounded-lg mb-4 cursor-pointer"
          >
            <div className="flex justify-between">
              <span>{q}</span>
              <span>+</span>
            </div>

            {active === index && (
              <p className="mt-4 text-gray-300">
                Sample answer content goes here.
              </p>
            )}
          </div>
        ))}
      </Container>
    </section>
  );
}
