import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";
import Button from "../components/home/Button";

export default function Contact() {
  return (
    <div className="relative bg-[#071952] overflow-hidden">
      <Navbar />

      {/* ========= HERO / CONTACT SECTION ========= */}
      <section className="relative pt-40 pb-32 px-6">
        {/* Gradient Glow Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.4),transparent_40%),radial-gradient(circle_at_10%_80%,rgba(56,189,248,0.3),transparent_40%)]"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            We’d love to <br /> hear from you
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            whether you have a project in mind, or want to collaborate or have
            a question that is not on the FAQ, feel free to reach out.
            Our Team is ready to help
          </p>

          {/* Contact Form */}
          <div className="mt-14 space-y-8">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-gray-200 rounded-full px-6 py-4 text-gray-700 outline-none"
            />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-gray-200 rounded-full px-6 py-4 text-gray-700 outline-none"
            />

            <textarea
              placeholder="Write your message"
              rows="6"
              className="w-full bg-gray-200 rounded-3xl px-6 py-6 text-gray-700 outline-none resize-none"
            />

            <div className="pt-4">
              <Button variant="primary">
                Send →
              </Button>
            </div>
          </div>
        </div>

        {/* Right Decorative Water Splash */}
        <img
          src="/water-right.png"
          alt="water splash"
          className="absolute right-0 top-40 w-[400px] opacity-40 hidden lg:block"
        />

        {/* Left Bottom Splash */}
        <img
          src="/water-left.png"
          alt="water splash"
          className="absolute left-0 bottom-0 w-[350px] opacity-30 hidden lg:block"
        />
      </section>

      {/* ========= FLOATING CHAT CARD ========= */}
      <div className="absolute right-20 bottom-60 hidden lg:block">
        <div className="w-64 bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-b from-red-500 to-pink-400 text-white p-5">
            <h3 className="font-semibold text-lg">
              Hello, nice to see you here 👋🏽
            </h3>
          </div>

          <div className="p-6 text-center">
            <Button variant="primary" className="w-full">
              Chat with us
            </Button>
          </div>
        </div>

        {/* Floating Chat Button */}
        <div className="absolute -right-6 -bottom-6 bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer">
          💬
        </div>
      </div>

      <Footer />
    </div>
  );
}
