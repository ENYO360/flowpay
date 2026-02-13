export default function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary:
      "bg-accent text-white hover:opacity-90",
    light:
      "bg-white text-accent hover:bg-gray-100",
  };

  return (
    <button
      className={`px-6 py-3 rounded-full font-medium transition ${styles[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
