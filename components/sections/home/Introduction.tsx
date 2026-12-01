import { introNarrow, introWide } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { ScrollThread } from "@/components/motion/ScrollThread";

export function Introduction() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      {/* The same line, carried over from the opening and off the edge of the page. */}
      <ScrollThread className="intro__art intro__art--wide" offset={["start 0.95", "end 0.6"]}>
        <LineFigure id="iw" figure={introWide} mode="scroll" />
      </ScrollThread>
      <ScrollThread className="intro__art intro__art--narrow" offset={["start 0.95", "end 0.6"]}>
        <LineFigure id="in" figure={introNarrow} mode="scroll" />
      </ScrollThread>

      <div className="wrap grid-12 intro__body">
        <Lines
          id="intro-title"
          className="display intro__title"
          lines={["Research begins", "with a question."]}
        />
        <div className="intro__text">
          <p className="lede" data-reveal="rise">
            The Islington Research Community brings together students, alumni, faculty, and researchers who
            want to follow one through.
          </p>
          <p className="quiet measure" data-reveal="rise">
            IRC is led by students, open to alumni, and supervised by the Research and Development Department of
            Islington College. Some of its questions will become papers and case studies. Others will become
            workshops, competitions, or pages of a magazine. The community exists to give each of them somewhere
            to begin, and people to work on it with.
          </p>
        </div>
      </div>
    </section>
  );
}
