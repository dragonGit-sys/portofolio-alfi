type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
