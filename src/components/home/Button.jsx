export default function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary:
      "bg-flowpay-gradient text-white hover:opacity-90",
    light:
      "bg-white text-accent hover:bg-gray-200",
  };

  return (
    <button
      className={`px-12 py-3 rounded-full font-medium transition ${styles[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
