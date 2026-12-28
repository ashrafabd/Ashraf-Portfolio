export function Logo({ className }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt=""
      width="32"
      height="32"
      className={className}
    />
  );
}
