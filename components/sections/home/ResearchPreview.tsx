import { lines } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { ResearchRow } from "@/components/sections/ResearchRow";
import { Thread } from "@/components/ui/Links";
import { getResearch } from "@/lib/content";

export function ResearchPreview() {
  const items = getResearch().slice(0, 3);

  return (
    <section className="section wrap" aria-labelledby="research-title">
      <div className="grid-12">
        <Lines
          id="research-title"
          className="display col-span-full lg:col-span-8"
          lines={["Ideas worth exploring."]}
        />
      </div>

      {items.length > 0 ? (
        <>
          <ol className="mt-[clamp(3rem,6vw,7rem)]" data-reveal="list">
            {items.map((item) => (
              <li key={item.slug} className="research-row">
                <ResearchRow item={item} />
              </li>
            ))}
          </ol>
          <p className="mt-12">
            <Thread href="/research">All research and publications</Thread>
          </p>
        </>
      ) : (
        <div className="grid-12 research-empty">
          <div className="research-empty__art">
            <LineFigure id="rl" figure={lines} mode="view" duration={2} />
          </div>
          <div className="research-empty__text">
            <p className="lede" data-reveal="rise">
              The archive is ready for its first entry. Journal articles, conference papers, case studies, and
              policy briefs will be published here with their authors, abstracts, and citations.
            </p>
            <p className="quiet mt-6 measure" data-reveal="rise">
              The Research and Innovation Wing leads projects across Information Technology and Business, and
              keeps the record of what they produce.
            </p>
            <p className="mt-10" data-reveal="rise">
              <Thread href="/research">Visit the archive</Thread>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
