export default function InputField({ label, ...props }) {
  return (
    <div className="mb-5">
      <label className="block text-[18px] mb-2">{label}</label>
      <input
        className="w-full bg-[#D9D9D9] text-black rounded-md px-3 py-2 focus:outline-none"
        {...props}
      />
    </div>
  );
}
