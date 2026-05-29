import MarqueeItem from "./components/marquee-section/marquee-item";

export default function MarqueeSection() {
  return (
    <section
      aria-label="Say hello to the new way of banking"
      className="overflow-hidden bg-white py-4 md:py-6"
    >
      {/* for complex interactions with display, we can use libraries like react-marquee , we avoid library overhead for now as we are not doing complex interactions */}
      <div className="marquee-track">
        <MarqueeItem brand="CB7" />
        <MarqueeItem brand="N7" />
        <MarqueeItem brand="CB7" />
        <MarqueeItem brand="N7" />
      </div>
    </section>
  );
}
