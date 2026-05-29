import Image from "next/image";

type FeatureChecklistProps = {
  items: string[];
};

export function FeatureChecklist({ items }: FeatureChecklistProps) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5">
          <Image
            src="/icons/check-icon.svg"
            alt=""
            width={30}
            height={31}
            className="size-[1.875rem] shrink-0"
          />
          <span className="text-base font-medium leading-[1.3] text-[#000d12]/70">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
