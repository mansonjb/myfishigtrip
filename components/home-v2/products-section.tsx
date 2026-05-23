"use client";

import { useState } from "react";
import { HLIcons, ProdIcons } from "./icons";
import { V2_TABS, V2_PRODUCTS } from "./data";

function Stars({ rating, count }: { rating: number; count: number }) {
  const full = Math.round(rating);
  return (
    <div className="hl-stars">
      <span className="hl-stars-fill">
        {"★★★★★".slice(0, full)}
        <span style={{ opacity: 0.25 }}>{"★★★★★".slice(full)}</span>
      </span>
      <span style={{ marginLeft: 6 }}>
        {rating.toFixed(1)}{" "}
        <span style={{ opacity: 0.6 }}>({count.toLocaleString("en-US")})</span>
      </span>
    </div>
  );
}

export function V2ProductsSection() {
  const [tab, setTab] = useState<string>("bass");
  const items = V2_PRODUCTS[tab];

  return (
    <section className="hl-section dark" id="gear">
      <div className="hl-sec-head">
        <div>
          <div
            className="hl-sec-eyebrow"
            style={{ color: "var(--hl-accent-2)" }}
          >
            Picks · Amazon
          </div>
          <h2
            className="hl-sec-title"
            style={{ color: "var(--hl-paper)" }}
          >
            Gear <span className="hl-script">picked</span>
            <br />
            by fishing style
          </h2>
        </div>
        <p
          className="hl-sec-blurb"
          style={{ color: "var(--hl-paper)", opacity: 0.7 }}
        >
          Affiliate links to Amazon. Field-tested selection — prices and
          availability vary with season.
        </p>
      </div>

      <div className="hl-tabs">
        {V2_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={"hl-tab" + (tab === t.id ? " active" : "")}
            onClick={() => setTab(t.id)}
          >
            <svg className="hl-tab-icon" viewBox="0 0 20 20" fill="none">
              <path
                d={t.icon}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t.label}
          </button>
        ))}
      </div>

      <div className="hl-products-grid">
        {items.map((p, i) => {
          const Icon = ProdIcons[i % ProdIcons.length];
          return (
            <a
              className="hl-product"
              href="#"
              key={p.sku}
              onClick={(e) => e.preventDefault()}
            >
              <div className="hl-product-img">
                <span className="hl-product-tag">{p.tag}</span>
                <Icon />
              </div>
              <div className="hl-product-brand">{p.brand}</div>
              <div className="hl-product-name">{p.name}</div>
              <Stars rating={p.rating} count={p.count} />
              <div className="hl-product-foot">
                <div className="hl-product-price">
                  {p.price}
                  {p.strike ? <small>{p.strike}</small> : null}
                </div>
                <span className="hl-amzn">
                  <HLIcons.cart /> Amazon
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
