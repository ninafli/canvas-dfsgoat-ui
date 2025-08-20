import Image from "next/image";

export default function Platforms() {
  return (
    <section className="section">
      <h2 className="text-5xl font-bold">Supported Platforms</h2>
      <div className="grid md:grid-cols-2 gap-12 items-start text-center">
        <div>
          <Image
            src="/logos/draftkings.svg"
            alt="DraftKings DFS"
            width={160}
            height={80}
            className="mx-auto"
          />
          <hr className="mt-4 mb-2 border-white/30 w-32 mx-auto" />
          <h3 className="text-lg font-semibold">DraftKings DFS</h3>
        </div>

        <div>
          <Image
            src="/logos/fanduel.svg"
            alt="FanDuel DFS"
            width={160}
            height={80}
            className="mx-auto"
          />
          <hr className="mt-4 mb-2 border-white/30 w-32 mx-auto" />
          <h3 className="text-lg font-semibold">FanDuel DFS</h3>
        </div>
      </div>
    </section>
  );
}
