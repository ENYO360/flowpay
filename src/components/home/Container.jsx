export default function Container({ children, className = "" }) {
  return (
    <div className={`max-w-full px-12 mx-auto ${className}`}>
      {children}
    </div>
  );
}
