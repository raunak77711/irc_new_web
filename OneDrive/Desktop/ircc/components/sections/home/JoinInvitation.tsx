import { company } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { Action } from "@/components/ui/Links";
import { joinHref } from "@/content/navigation";

/** The line comes back, and settles around the question it started from. */
export function JoinInvitation() {
  return (
    <section className="join-home on-dark" aria-labelledby="join-title">
      <div className="wrap join-home__body">
        <Lines id="join-title" className="mega" lines={["Good questions", "deserve good", "company."]} />
        <div className="join-home__foot">
          <p className="lede" data-reveal="rise">
            Join a community of curious thinkers, researchers, and innovators working together to turn ideas into
            meaningful contributions.
          </p>
          <Action href={joinHref} light>
            Become a member
          </Action>
        </div>
      </div>
      <ScrollThread className="join-home__art" offset={["start 1", "end 0.85"]}>
        <LineFigure id="jc" figure={company} mode="scroll" />
      </ScrollThread>
    </section>
  );
}
