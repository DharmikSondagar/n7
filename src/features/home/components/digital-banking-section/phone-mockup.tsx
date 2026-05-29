import Image from "next/image";

type PhoneMockupProps = {
  screenSrc: string;
  alt: string;
  className?: string;
};

export function PhoneMockup({ screenSrc, alt, className }: PhoneMockupProps) {
  return (
    <div
      className={
        className ?? "relative  w-[13.75rem] shrink-0 sm:w-[15rem] lg:w-[16.75rem]"
      }
    >
      <div className="relative aspect-[268/543] w-full">
        <Image
          src="/images/home-page/digital-banking/iphone-frame.png"
          alt=""
          fill
          className="z-0 object-contain"
          sizes="(max-width: 768px) 220px, 268px"
        />

        <div className="absolute left-[5.6%] top-[2.3%] z-10 h-[95.9%] w-[89.6%] overflow-hidden rounded-[1.75rem]">
          <Image
            src={screenSrc}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 200px, 240px"
          />
        </div>
      </div>
    </div>
  );
}
