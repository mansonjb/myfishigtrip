import { HLIcons } from "./icons";
import { V2_POSTS } from "./data";

export function V2JournalSection() {
  return (
    <section className="hl-section" id="journal">
      <div className="hl-sec-head">
        <div>
          <div className="hl-sec-eyebrow">Journal</div>
          <h2 className="hl-sec-title">
            Field <span className="hl-script">notes</span>
          </h2>
        </div>
        <p className="hl-sec-blurb">
          Technique deep-dives, gear reviews and trip reports — written by
          anglers, for anglers.
        </p>
      </div>
      <div className="hl-journal">
        {V2_POSTS.map((p, i) => (
          <article className="hl-post" key={i}>
            <div
              className="hl-post-img"
              style={{ backgroundImage: `url("${p.img}")` }}
            >
              <span className="hl-post-img-label">{p.label}</span>
            </div>
            <div className="hl-post-body">
              <div className="hl-post-meta">{p.cat} · 6 min read</div>
              <h4>{p.title}</h4>
              <p>{p.excerpt}</p>
              <a href="#">
                Read the article <HLIcons.arrowR />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
