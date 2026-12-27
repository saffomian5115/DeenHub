export const metadata = {
  title: "3D",
  description: "Interactive 3D Hajj and Umrah guide, and a 3D Hadith library.",
};

const PAGES = [
  {
    href: "/3d/DeenHub_3D_Hajj_and_Umrah_Guide.html",
    title: "3D Hajj and Umrah Guide",
    text: "Walk through every rite of Umrah and Hajj in 3D. Click landmarks for details, change day and night, or take an auto tour.",
  },
  {
    href: "/3d/DeenHub_3D_Hadith_Library.html",
    title: "3D Hadith Library",
    text: "Open the Hadith books on a 3D shelf, turn the pages and read the hadith.",
  },
];

export default function ThreeDPage() {
  return (
    <>
      <h1 className="page-title">3D</h1>
      <p className="page-sub">Two interactive 3D pages. Both need an internet connection.</p>

      <section className="grid gap-3 md:grid-cols-2">
        {PAGES.map((page) => (
          <a key={page.href} href={page.href} target="_blank" rel="noopener" className="card tile">
            <span className="badge">3D</span>
            <h2 className="mt-2 text-lg font-semibold">{page.title}</h2>
            <p className="muted text-sm">{page.text}</p>
            <span className="btn btn-sm mt-3">Open</span>
          </a>
        ))}
      </section>

      <p className="muted mt-6 text-sm">
        These pages load the three.js library from cdn.jsdelivr.net, so they do not work offline. If a page stays
        black, check your internet connection.
      </p>
    </>
  );
}
