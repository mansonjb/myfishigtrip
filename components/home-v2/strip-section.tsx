"use client";

export function V2StripSection() {
  return (
    <section className="hl-strip">
      <div>
        <h3>
          The <span className="hl-script">Friday</span> bulletin
        </h3>
        <p>
          One spot, three lures, one article. Every Friday in your inbox. No
          spam — just fishing.
        </p>
      </div>
      <form
        className="hl-strip-form"
        onSubmit={(e) => e.preventDefault()}
      >
        <input type="email" placeholder="your@email.com" aria-label="Email" />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}
