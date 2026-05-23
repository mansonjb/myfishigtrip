"use client";

import { useState } from "react";
import { HLIcons } from "./icons";
import { V2_SPOTS, V2_SPOT_IMAGES } from "./data";

export function V2SpotsSection() {
  const [active, setActive] = useState(0);
  const s = V2_SPOTS[active];
  const img = V2_SPOT_IMAGES[s.num];

  return (
    <section className="hl-section" id="spots">
      <div className="hl-sec-head">
        <div>
          <div className="hl-sec-eyebrow">Spots · 2026</div>
          <h2 className="hl-sec-title">
            The best
            <br />
            <span className="hl-script">waters</span> to fish
          </h2>
        </div>
        <p className="hl-sec-blurb">
          Five standout destinations, picked by our team and the community. Each
          card lists species, season, regulations and technique tips.
        </p>
      </div>

      <div className="hl-spots-grid">
        <div className="hl-spots-list">
          {V2_SPOTS.map((spot, i) => (
            <button
              key={spot.num}
              type="button"
              className={"hl-spot-item" + (i === active ? " active" : "")}
              onClick={() => setActive(i)}
            >
              <span className="hl-spot-num">{spot.num}</span>
              <div>
                <div className="hl-spot-name">{spot.name}</div>
                <div className="hl-spot-region">
                  {spot.region} · {spot.type}
                </div>
              </div>
              <span className="hl-spot-arrow">
                <HLIcons.arrowR />
              </span>
            </button>
          ))}
        </div>

        <div className="hl-spot-detail">
          <div
            className="hl-spot-image"
            style={{
              background: img
                ? `${s.bg}, url("${img}") center/cover`
                : s.bg,
              backgroundBlendMode: img ? "multiply" : undefined,
            }}
          >
            <span className="hl-spot-label">📍 {s.region}</span>
            <svg
              viewBox="0 0 400 280"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              }}
              preserveAspectRatio="none"
            >
              <defs>
                <pattern
                  id={`topo-${s.num}`}
                  x="0"
                  y="0"
                  width="400"
                  height="280"
                  patternUnits="userSpaceOnUse"
                >
                  {Array.from({ length: 10 }).map((_, k) => (
                    <path
                      key={k}
                      d={`M0 ${30 + k * 28} Q 100 ${10 + k * 28} 200 ${
                        30 + k * 28
                      } T 400 ${30 + k * 28}`}
                      fill="none"
                      stroke="#F6F1E7"
                      strokeWidth="0.6"
                      opacity="0.22"
                    />
                  ))}
                </pattern>
              </defs>
              <rect width="400" height="280" fill={`url(#topo-${s.num})`} />
              <circle cx="280" cy="150" r="10" fill="#E8623C" opacity="0.25" />
              <circle cx="280" cy="150" r="5" fill="#E8623C" />
              <text
                x="295"
                y="155"
                fill="#F6F1E7"
                fontFamily="var(--font-jetbrains)"
                fontSize="10"
              >
                {s.num} · {s.name.toUpperCase()}
              </text>
            </svg>
            <div
              style={{
                position: "absolute",
                bottom: 18,
                right: 18,
                textAlign: "right",
              }}
            >
              <div
                className="hl-script"
                style={{
                  fontSize: 54,
                  color: "var(--hl-accent)",
                  lineHeight: 1,
                }}
              >
                {s.tags[0]}
              </div>
            </div>
          </div>
          <div className="hl-spot-info">
            <div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <div className="hl-spot-tags">
                {s.tags.map((t) => (
                  <span key={t} className="hl-spot-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="hl-spot-stats">
              <div>
                Species<strong>{s.fish.split(",")[0]}</strong>
              </div>
              <div>
                Season<strong>{s.season}</strong>
              </div>
              <div>
                Level<strong>{s.difficulty}</strong>
              </div>
              <div>
                License
                <strong style={{ fontSize: 13 }}>{s.license}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
