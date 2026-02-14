export default function SelectField({ label, children }) {
  return (
    <div className="mb-5">
      <label className=" text-[18px] mb-2 flex justify-between">
        {label}
        <span className="text-accentt text-xs cursor-pointer">
          Other country
        </span>
      </label>

      <select className="w-full bg-[#D9D9D9] text-black rounded-md px-3 py-2">
        {children}
      </select>
    </div>
  );
}
