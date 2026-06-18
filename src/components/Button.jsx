export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-body-medium transition-colors duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-white hover:text-[#4356D6] border border-[#4356D6]",

    secondary:
      "bg-white text-[#4356D6] border-2 border-[#4356D6] hover:bg-[#4356D6] hover:text-white",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
