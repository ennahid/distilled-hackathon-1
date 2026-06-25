export default function Logo() {
  return (
    <a href="#" aria-label="Adverts.ie home" className="flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/advert-header-logo.svg"
        alt="Adverts.ie"
        className="block h-[20px] w-auto"
      />
    </a>
  );
}
