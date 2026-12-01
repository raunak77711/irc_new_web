import Image from "next/image";
import { fivefold, seats } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { leadership } from "@/content/leadership";
import type { Post, WingId } from "@/types/content";

const figures = {
  "research-innovation": fivefold(["jade", "teal", "cyan", "blue", "slate", "blue", "cyan", "teal", "jade"]),
  "research-engagement": fivefold(["plum", "rose", "red", "coral", "orange", "amber", "orange", "red", "plum"]),
};

/**
 * Five loops for the five seats a Wing Board can have. The three offices are
 * filled points; the two further seats are drawn open.
 */
export function WingBoard({ wing, id }: { wing: WingId; id: string }) {
  const posts = leadership.boards[wing];

  return (
    <div className="board">
      <div className="board__art" data-wing={wing}>
        <LineFigure
          id={id}
          figure={figures[wing]}
          mode="view"
          duration={2}
          under={
            <g>
              {seats.map(([x, y], i) => (
                <circle
                  key={i}
                  cx={Math.round(x)}
                  cy={Math.round(y)}
                  r={i < 3 ? 15 : 13}
                  className={i < 3 ? "seat" : "seat seat--open"}
                />
              ))}
            </g>
          }
        />
      </div>
      <div className="board__text">
        <ol className="board__posts" data-reveal="list">
          {posts.map((post) => (
            <PostEntry key={post.role + (post.person?.name ?? "")} post={post} />
          ))}
        </ol>
        {posts.length < 5 && (
          <p className="small quiet board__note">
            A Wing Board has three to five members. The remaining seats are held by Wing Board Members, and the R&amp;D
            Supervisor decides the size of each board.
          </p>
        )}
      </div>
    </div>
  );
}

/** Each unit of the Research Engagement Wing has one leader. */
export function UnitLeader({ post }: { post: Post }) {
  return (
    <div className="unit-leader">
      <p className="label">Unit leader</p>
      <p className="quiet">{post.person ? post.person.name : "To be announced"}</p>
    </div>
  );
}

function PostEntry({ post }: { post: Post }) {
  return (
    <li className="post">
      {post.person?.photo && (
        <Image
          src={post.person.photo.src}
          width={post.person.photo.width}
          height={post.person.photo.height}
          alt={post.person.photo.alt}
          className="post__photo"
          loading="lazy"
        />
      )}
      <div>
        <p className="heading">{post.person ? post.person.name : post.role}</p>
        {post.person && <p className="label mt-1">{post.role}</p>}
        {post.duty && <p className="quiet mt-2 measure">{post.duty}</p>}
        {post.person?.bio && <p className="mt-3 measure">{post.person.bio}</p>}
      </div>
    </li>
  );
}
