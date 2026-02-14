import logo from "../../assets/images/flowpay-logo.png";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">

      {/* Logo */}
      <img
        src={logo}
        alt="FlowPay"
        className="w-28 mb-8"
      />

      {/* Card */}
      <div className="w-full max-w-md bg-primary rounded-xl p-8 text-white shadow-lg">
        {children}
      </div>
    </div>
  );
}
