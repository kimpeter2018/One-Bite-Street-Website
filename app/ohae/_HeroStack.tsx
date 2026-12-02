interface HeroStackProps {
  /** Full-screen hand-drawn illustration, WITHOUT the shop name */
  hero: React.ReactNode;
  /** The shop name as its own layer (image or text) */
  name: React.ReactNode;
  /** The intro section */
  children: React.ReactNode;
}

export default function HeroStack({ hero, name, children }: HeroStackProps) {
  return (
    <div className="ohae-stack">
      <div className="ohae-bg">
        {hero}
      </div>

      <h2 id="ohae-title" className="ohae-name">
        {name}
      </h2>

      <div id="ohae-intro" className="ohae-intro-wrap">
        {children}
      </div>
    </div>
  );
}
