const Item = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="border-t border-white/40 pt-5">
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="mt-3 text-white/85">{children}</p>
  </div>
);

export default function Features() {
  return (
    <section className="section">
      <h2 className="text-4xl font-bold">Customizable Lineups</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-10">
        <Item title="Edit Projections">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </Item>
        <Item title="Normalize by Rankings">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </Item>
        <Item title="Force Include/Exclude">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </Item>
      </div>
    </section>
  );
}
