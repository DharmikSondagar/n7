import Image from "next/image";

export function SectionBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Image
        src="/images/home-page/digital-banking/bg-ellipse.svg"
        alt=""
        width={480}
        height={1246}
        className="digital-banking-bg digital-banking-bg-ellipse"
        priority={false}
      />

      <Image
        src="/images/home-page/digital-banking/bg-n7.png"
        alt=""
        width={744}
        height={687}
        className="digital-banking-bg digital-banking-bg-n7"
        priority={false}
      />
    </div>
  );
}

export function CtaCardBackground() {
  return (
    <Image
      src="/images/home-page/digital-banking/bg-cta-n7.png"
      alt=""
      width={744}
      height={687}
      className="digital-banking-bg digital-banking-cta-bg-n7"
      aria-hidden="true"
    />
  );
}
