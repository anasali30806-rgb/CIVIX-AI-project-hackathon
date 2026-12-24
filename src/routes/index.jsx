import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  BrainCircuit,
  Check,
  ChevronRight,
  HeartHandshake,
  MapPin,
  Menu,
  Recycle,
  ShieldCheck,
  Waves,
  X,
  Zap,
  CarFront,
} from "lucide-react";
import { BrandLogo } from "../components/brand-logo";
import { HeroMotion } from "../components/hero-motion";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIVIX AI — A smarter, safer, cleaner Karachi" },
      {
        name: "description",
        content:
          "A Karachi-first civic intelligence platform for reporting, understanding, and responding to neighborhood issues.",
      },
      { property: "og:title", content: "CIVIX AI — Karachi Smart City" },
      {
        property: "og:description",
        content: "Turning Karachi's Problems into Intelligent Solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
function CitySketch() {
  return _jsxs("div", {
    className: "city-sketch",
    "aria-label": "Illustrative Karachi city map",
    children: [
      _jsxs("div", {
        className: "city-sketch__topline",
        children: [
          _jsx("span", { className: "live-dot" }),
          _jsx("span", { children: "ONE CITY. SHARED MOMENTUM." }),
          _jsx("span", {
            className: "city-sketch__coordinates",
            children: "24.8607\u00B0 N\u00A0 67.0011\u00B0 E",
          }),
        ],
      }),
      _jsxs("svg", {
        viewBox: "0 0 640 410",
        className: "city-sketch__map",
        role: "img",
        "aria-label": "Illustrative map of Karachi with civic service markers",
        children: [
          _jsxs("defs", {
            children: [
              _jsx("pattern", {
                id: "map-grid",
                width: "34",
                height: "34",
                patternUnits: "userSpaceOnUse",
                children: _jsx("path", {
                  d: "M 34 0 L 0 0 0 34",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1",
                }),
              }),
              _jsxs("linearGradient", {
                id: "map-area",
                x1: "0",
                y1: "0",
                x2: "1",
                y2: "1",
                children: [
                  _jsx("stop", { offset: "0", stopColor: "var(--brand-blue)", stopOpacity: ".12" }),
                  _jsx("stop", { offset: "1", stopColor: "var(--brand-teal)", stopOpacity: ".08" }),
                ],
              }),
            ],
          }),
          _jsx("rect", { width: "640", height: "410", fill: "url(#map-grid)" }),
          _jsx("path", {
            d: "M-18 280 C80 245 118 275 181 222 S267 169 329 196 407 250 476 190 554 104 674 117",
            fill: "none",
            stroke: "var(--map-road)",
            strokeWidth: "26",
            strokeLinecap: "round",
          }),
          _jsx("path", {
            d: "M-18 280 C80 245 118 275 181 222 S267 169 329 196 407 250 476 190 554 104 674 117",
            fill: "none",
            stroke: "var(--brand-blue)",
            strokeWidth: "2",
            strokeDasharray: "5 9",
            strokeLinecap: "round",
          }),
          _jsx("path", {
            d: "M96 35 C136 88 122 131 166 171 S196 283 242 352 M312 14 C284 83 318 110 301 161 S365 265 355 394 M524 31 C487 88 502 115 452 164 S423 299 469 370",
            fill: "none",
            stroke: "var(--map-road)",
            strokeWidth: "16",
            strokeLinecap: "round",
          }),
          _jsx("path", {
            d: "M90 73 C160 17 200 60 248 47 S347 61 390 40 501 66 553 34 M61 339 C137 301 191 359 263 337 S404 362 477 333 565 349 626 306",
            fill: "none",
            stroke: "var(--map-water)",
            strokeWidth: "4",
            strokeLinecap: "round",
          }),
          _jsx("path", {
            d: "M104 121 C164 79 208 106 244 92 L281 129 260 171 207 183 169 160 121 173Z",
            fill: "url(#map-area)",
            stroke: "var(--brand-blue)",
            strokeOpacity: ".23",
          }),
          _jsx("path", {
            d: "M380 229 L421 193 467 204 491 250 459 281 411 269Z",
            fill: "url(#map-area)",
            stroke: "var(--brand-teal)",
            strokeOpacity: ".34",
          }),
          _jsx("text", { x: "115", y: "112", className: "map-label", children: "NORTH NAZIMABAD" }),
          _jsx("text", { x: "400", y: "296", className: "map-label", children: "GULSHAN-E-IQBAL" }),
          _jsx("text", { x: "222", y: "319", className: "map-label", children: "SADDAR" }),
          _jsx("text", {
            x: "438",
            y: "91",
            className: "map-label",
            children: "GULISTAN-E-JAUHAR",
          }),
          _jsxs("g", {
            transform: "translate(300 188)",
            children: [
              _jsx("circle", { r: "24", className: "map-marker-halo" }),
              _jsx("circle", { r: "9", className: "map-marker" }),
              _jsx("circle", { r: "3", className: "map-marker-core" }),
            ],
          }),
          _jsxs("g", {
            transform: "translate(188 259)",
            children: [
              _jsx("circle", { r: "17", className: "map-marker-halo map-marker-halo--teal" }),
              _jsx("circle", { r: "7", className: "map-marker map-marker--teal" }),
              _jsx("circle", { r: "2.5", className: "map-marker-core" }),
            ],
          }),
          _jsxs("g", {
            transform: "translate(472 168)",
            children: [
              _jsx("circle", { r: "18", className: "map-marker-halo map-marker-halo--green" }),
              _jsx("circle", { r: "7", className: "map-marker map-marker--green" }),
              _jsx("circle", { r: "2.5", className: "map-marker-core" }),
            ],
          }),
        ],
      }),
      _jsxs("div", {
        className: "map-caption",
        children: [
          _jsx("span", {
            className: "map-caption__icon",
            children: _jsx(MapPin, { size: 16, strokeWidth: 2.2 }),
          }),
          _jsxs("span", {
            children: [
              _jsx("strong", { children: "Karachi, Pakistan" }),
              _jsx("small", { children: "Illustrative city view" }),
            ],
          }),
          _jsx("span", { className: "map-caption__badge", children: "BUILT FOR THE CITY" }),
        ],
      }),
      _jsx("span", {
        className: "map-disclaimer",
        children: "Illustrative preview \u00B7 no live reports shown",
      }),
    ],
  });
}
function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return _jsxs("main", {
    className: "landing-page",
    children: [
      _jsx("header", {
        className: "site-header",
        children: _jsxs("div", {
          className: "site-header__inner",
          children: [
            _jsx(Link, {
              to: "/",
              "aria-label": "CIVIX AI home",
              className: "header-brand",
              children: _jsx(BrandLogo, {}),
            }),
            _jsxs("nav", {
              className: `main-nav${menuOpen ? " main-nav--open" : ""}`,
              "aria-label": "Main navigation",
              children: [
                _jsx("a", {
                  href: "#how-it-works",
                  onClick: () => setMenuOpen(false),
                  children: "How it works",
                }),
                _jsx("a", {
                  href: "#services",
                  onClick: () => setMenuOpen(false),
                  children: "Service areas",
                }),
                _jsx("a", {
                  href: "#about",
                  onClick: () => setMenuOpen(false),
                  children: "Our approach",
                }),
                _jsx("a", {
                  href: "#city-map",
                  onClick: () => setMenuOpen(false),
                  children: "Live city map",
                }),
                _jsx(Link, {
                  to: "/workspace",
                  search: { view: "assistant" },
                  onClick: () => setMenuOpen(false),
                  children: "AI assistant",
                }),
                _jsx(Link, {
                  to: "/login",
                  className: "main-nav__mobile-action",
                  onClick: () => setMenuOpen(false),
                  children: "Sign in",
                }),
                _jsx(Link, {
                  to: "/workspace",
                  search: { view: "report" },
                  className: "main-nav__mobile-action",
                  onClick: () => setMenuOpen(false),
                  children: "Report an issue",
                }),
              ],
            }),
            _jsxs("div", {
              className: "site-header__actions",
              children: [
                _jsx(Link, { to: "/login", className: "text-link", children: "Sign in" }),
                _jsxs(Link, {
                  to: "/workspace",
                  search: { view: "report" },
                  className: "button button--small button--navy",
                  children: ["Report an issue ", _jsx(ArrowRight, { size: 16 })],
                }),
              ],
            }),
            _jsx("button", {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-label": menuOpen ? "Close navigation" : "Open navigation",
              "aria-expanded": menuOpen,
              onClick: () => setMenuOpen(!menuOpen),
              children: menuOpen ? _jsx(X, { size: 19 }) : _jsx(Menu, { size: 19 }),
            }),
          ],
        }),
      }),
      _jsxs("section", {
        className: "hero-section",
        children: [
          _jsx(HeroMotion, {}),
          _jsxs("div", {
            className: "hero-section__inner",
            children: [
              _jsxs("div", {
                className: "hero-copy",
                children: [
                  _jsxs("p", {
                    className: "eyebrow",
                    children: [_jsx("span", { className: "eyebrow-line" }), " KARACHI, CONNECTED"],
                  }),
                  _jsxs("h1", {
                    children: [
                      "A Smarter, Safer and Cleaner ",
                      _jsx("span", { children: "Karachi" }),
                      " Starts Here.",
                    ],
                  }),
                  _jsx("p", {
                    className: "hero-copy__description",
                    children:
                      "Turn everyday civic concerns into clear, actionable reports. CIVIX AI brings neighbors, city teams, and intelligent tools together around the issues that matter.",
                  }),
                  _jsxs("div", {
                    className: "hero-actions",
                    children: [
                      _jsxs(Link, {
                        to: "/workspace",
                        search: { view: "report" },
                        className: "button button--primary",
                        children: ["Report an issue ", _jsx(ArrowRight, { size: 17 })],
                      }),
                      _jsxs(Link, {
                        to: "/workspace",
                        search: { view: "overview" },
                        className: "button button--quiet",
                        children: ["Explore city dashboard ", _jsx(ChevronRight, { size: 17 })],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "hero-assurance",
                    children: [
                      _jsx("span", {
                        className: "hero-assurance__icon",
                        children: _jsx(Check, { size: 14 }),
                      }),
                      _jsx("span", {
                        children: "One place to report. A clearer path to response.",
                      }),
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "hero-visual",
                children: [
                  _jsx("div", { className: "hero-visual__halo hero-visual__halo--one" }),
                  _jsx("div", { className: "hero-visual__halo hero-visual__halo--two" }),
                  _jsx(CitySketch, {}),
                  _jsxs("div", {
                    className: "hero-note",
                    children: [
                      _jsx("span", {
                        className: "hero-note__spark",
                        children: _jsx(BrainCircuit, { size: 18 }),
                      }),
                      _jsxs("span", {
                        children: [
                          _jsx("strong", { children: "City intelligence," }),
                          _jsx("small", { children: "with people at the center." }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("span", {
                    className: "hero-visual__index",
                    children: ["01 ", _jsx("span", { children: "/" }), " 06"],
                  }),
                ],
              }),
            ],
          }),
          _jsxs("div", {
            className: "hero-bottomline",
            children: [
              _jsx("span", { children: "MADE FOR KARACHI'S NEIGHBORHOODS" }),
              _jsxs("a", {
                href: "#services",
                children: ["EXPLORE SIX SERVICE AREAS ", _jsx(ArrowDownRight, { size: 15 })],
              }),
            ],
          }),
        ],
      }),
      _jsxs("section", {
        className: "impact-section",
        "aria-labelledby": "impact-title",
        children: [
          _jsxs("div", {
            className: "impact-section__heading",
            children: [
              _jsxs("p", {
                className: "eyebrow",
                children: [
                  _jsx("span", { className: "eyebrow-line" }),
                  " A CITY, BETTER CONNECTED",
                ],
              }),
              _jsx("h2", {
                id: "impact-title",
                children: "A clearer picture starts with every voice.",
              }),
              _jsx("p", {
                children: "Illustrative platform indicators, shown as demonstration data.",
              }),
            ],
          }),
          _jsx("div", {
            className: "impact-grid",
            children: [
              ["2,480", "Reports shared"],
              ["1,320", "Under review"],
              ["860", "Marked resolved"],
              ["42", "Neighborhoods represented"],
            ].map(([value, label]) =>
              _jsxs(
                "article",
                {
                  children: [
                    _jsx("strong", { children: value }),
                    _jsx("span", { children: label }),
                    _jsx("small", { children: "DEMO STATISTIC" }),
                  ],
                },
                label,
              ),
            ),
          }),
        ],
      }),
      _jsxs("section", {
        className: "services-section",
        id: "services",
        children: [
          _jsxs("div", {
            className: "section-heading",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("p", {
                    className: "eyebrow",
                    children: [_jsx("span", { className: "eyebrow-line" }), " CIVIC SERVICES"],
                  }),
                  _jsx("h2", { children: "One city. Six ways to make it better." }),
                ],
              }),
              _jsx("p", {
                children:
                  "Find the right place for a concern, then share the details that help move it forward.",
              }),
            ],
          }),
          _jsxs("div", {
            className: "service-grid",
            children: [
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--blue",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(Waves, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "01 / WATER" }),
                  _jsx("h3", { children: "Paani Alert" }),
                  _jsx("p", { children: "Water supply, drainage and rain management." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--sky",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(CarFront, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "02 / MOBILITY" }),
                  _jsx("h3", { children: "Safar Saathi" }),
                  _jsx("p", { children: "Road conditions and smarter transportation." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--green",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(ShieldCheck, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "03 / SAFETY" }),
                  _jsx("h3", { children: "Mehfooz" }),
                  _jsx("p", { children: "Public spaces that feel safer for everyone." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--mint",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(Recycle, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "04 / CLEAN CITY" }),
                  _jsx("h3", { children: "Saaf Karachi" }),
                  _jsx("p", { children: "Waste collection and neighborhood cleanliness." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--amber",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(Zap, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "05 / ENERGY" }),
                  _jsx("h3", { children: "Bijli Buddy" }),
                  _jsx("p", { children: "Energy concerns and local infrastructure." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "service-card service-card--rose",
                children: [
                  _jsx("span", {
                    className: "service-card__icon",
                    children: _jsx(HeartHandshake, { size: 21 }),
                  }),
                  _jsx("span", { className: "service-card__number", children: "06 / COMMUNITY" }),
                  _jsx("h3", { children: "Khidmat" }),
                  _jsx("p", { children: "Community welfare and neighborhood support." }),
                  _jsx("span", {
                    className: "service-card__arrow",
                    children: _jsx(ArrowRight, { size: 17 }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      _jsxs("section", {
        className: "intelligence-section",
        id: "about",
        children: [
          _jsxs("div", {
            className: "intelligence-section__intro",
            children: [
              _jsxs("p", {
                className: "eyebrow",
                children: [_jsx("span", { className: "eyebrow-line" }), " CIVIC INTELLIGENCE"],
              }),
              _jsx("h2", { children: "Meet the intelligence behind a smarter city." }),
              _jsx("p", {
                children:
                  "Purpose-built tools can help turn a neighborhood concern into information people can understand and act on.",
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "assistant" },
                className: "button button--primary",
                children: ["Explore CIVIX Assistant ", _jsx(ArrowRight, { size: 16 })],
              }),
            ],
          }),
          _jsxs("div", {
            className: "intelligence-cards",
            children: [
              _jsxs("article", {
                children: [
                  _jsx("span", { children: _jsx(BrainCircuit, { size: 20 }) }),
                  _jsx("strong", { children: "Understand the report" }),
                  _jsx("small", { children: "Organize clear details and context." }),
                ],
              }),
              _jsxs("article", {
                children: [
                  _jsx("span", { children: _jsx(ShieldCheck, { size: 20 }) }),
                  _jsx("strong", { children: "Prioritize thoughtfully" }),
                  _jsx("small", { children: "Surface urgency for human review." }),
                ],
              }),
              _jsxs("article", {
                children: [
                  _jsx("span", { children: _jsx(MapPin, { size: 20 }) }),
                  _jsx("strong", { children: "Route with context" }),
                  _jsx("small", { children: "Keep location and service area visible." }),
                ],
              }),
              _jsxs("article", {
                children: [
                  _jsx("span", { children: _jsx(Activity, { size: 20 }) }),
                  _jsx("strong", { children: "Follow the journey" }),
                  _jsx("small", { children: "Make sample next steps easier to see." }),
                ],
              }),
            ],
          }),
        ],
      }),
      _jsxs("section", {
        className: "map-preview-section",
        id: "city-map",
        children: [
          _jsxs("div", {
            className: "map-preview-copy",
            children: [
              _jsxs("p", {
                className: "eyebrow",
                children: [_jsx("span", { className: "eyebrow-line" }), " A NEIGHBORHOOD VIEW"],
              }),
              _jsx("h2", { children: "See the city through a shared lens." }),
              _jsx("p", {
                children:
                  "Explore a clearly labeled illustrative city view. Sample markers are not live complaints and do not represent verified city activity.",
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "map" },
                className: "button button--navy",
                children: ["Explore demo city map ", _jsx(ArrowRight, { size: 16 })],
              }),
            ],
          }),
          _jsxs("div", {
            className: "map-preview-card",
            children: [
              _jsxs("div", {
                className: "map-preview-card__label",
                children: [
                  _jsxs("span", { children: [_jsx("i", {}), " ILLUSTRATIVE SAMPLE MAP"] }),
                  _jsx(MapPin, { size: 17 }),
                ],
              }),
              _jsxs("div", {
                className: "map-preview-art",
                children: [
                  _jsx("span", { children: "NORTH NAZIMABAD" }),
                  _jsx("span", { children: "GULSHAN-E-IQBAL" }),
                  _jsx("span", { children: "SADDAR" }),
                  _jsx("i", { className: "map-preview-pin map-preview-pin--one" }),
                  _jsx("i", { className: "map-preview-pin map-preview-pin--two" }),
                  _jsx("i", { className: "map-preview-pin map-preview-pin--three" }),
                ],
              }),
              _jsxs("p", {
                children: [
                  _jsx(MapPin, { size: 14 }),
                  " Karachi, Pakistan ",
                  _jsx("span", { children: "Sample markers only" }),
                ],
              }),
            ],
          }),
        ],
      }),
      _jsxs("section", {
        className: "approach-section",
        id: "how-it-works",
        children: [
          _jsxs("div", {
            className: "approach-section__intro",
            children: [
              _jsxs("p", {
                className: "eyebrow eyebrow--light",
                children: [_jsx("span", { className: "eyebrow-line" }), " A BETTER WAY FORWARD"],
              }),
              _jsxs("h2", {
                children: [
                  "From \u201Csomeone should\u201D",
                  _jsx("br", {}),
                  "to \u201Cwe\u2019re on it.\u201D",
                ],
              }),
              _jsx("p", {
                children:
                  "Clearer information helps the right people understand what is happening and what could happen next.",
              }),
              _jsxs(Link, {
                to: "/workspace",
                search: { view: "report" },
                className: "button button--light",
                children: ["Be part of the change ", _jsx(ArrowRight, { size: 17 })],
              }),
              _jsx("div", { className: "approach-orbit approach-orbit--one" }),
              _jsx("div", { className: "approach-orbit approach-orbit--two" }),
              _jsx("div", {
                className: "approach-signal",
                children: _jsx(BrainCircuit, { size: 23 }),
              }),
            ],
          }),
          _jsxs("div", {
            className: "steps-list",
            children: [
              _jsxs("article", {
                className: "step-row",
                children: [
                  _jsx("span", { className: "step-row__number", children: "01" }),
                  _jsxs("span", {
                    className: "step-row__body",
                    children: [
                      _jsx("strong", { children: "Share what you see" }),
                      _jsx("small", {
                        children: "Describe a local concern and where it is happening.",
                      }),
                    ],
                  }),
                  _jsx("span", {
                    className: "step-row__icon",
                    children: _jsx(MapPin, { size: 19 }),
                  }),
                ],
              }),
              _jsxs("article", {
                className: "step-row",
                children: [
                  _jsx("span", { className: "step-row__number", children: "02" }),
                  _jsxs("span", {
                    className: "step-row__body",
                    children: [
                      _jsx("strong", { children: "Make the details clearer" }),
                      _jsx("small", {
                        children: "Organize the report so it is easier to understand.",
                      }),
                    ],
                  }),
                  _jsx("span", {
                    className: "step-row__icon",
                    children: _jsx(BrainCircuit, { size: 19 }),
                  }),
                ],
              }),
              _jsxs("article", {
                className: "step-row",
                children: [
                  _jsx("span", { className: "step-row__number", children: "03" }),
                  _jsxs("span", {
                    className: "step-row__body",
                    children: [
                      _jsx("strong", { children: "Keep the city in the loop" }),
                      _jsx("small", {
                        children: "Help everyone see the concern and its next steps.",
                      }),
                    ],
                  }),
                  _jsx("span", {
                    className: "step-row__icon",
                    children: _jsx(Activity, { size: 19 }),
                  }),
                ],
              }),
              _jsx("p", {
                className: "steps-note",
                children:
                  "CIVIX AI is a civic reporting platform, not an emergency dispatch service.",
              }),
            ],
          }),
        ],
      }),
      _jsxs("section", {
        className: "closing-cta",
        children: [
          _jsxs("div", {
            className: "closing-cta__copy",
            children: [
              _jsx("span", {
                className: "closing-cta__mark",
                children: _jsx(HeartHandshake, { size: 21 }),
              }),
              _jsxs("div", {
                children: [
                  _jsx("p", { className: "eyebrow", children: "A CITY WORKS BETTER TOGETHER" }),
                  _jsx("h2", { children: "Your neighborhood voice belongs here." }),
                ],
              }),
            ],
          }),
          _jsxs(Link, {
            to: "/workspace",
            search: { view: "report" },
            className: "button button--primary",
            children: ["Get started ", _jsx(ArrowRight, { size: 17 })],
          }),
        ],
      }),
      _jsxs("footer", {
        className: "site-footer",
        children: [
          _jsxs("div", {
            className: "site-footer__main",
            children: [
              _jsxs("div", {
                className: "site-footer__brand",
                children: [
                  _jsx(Link, {
                    to: "/",
                    "aria-label": "CIVIX AI home",
                    children: _jsx(BrandLogo, { className: "brand-wordmark--footer" }),
                  }),
                  _jsxs("p", {
                    children: [
                      "Turning Karachi's Problems",
                      _jsx("br", {}),
                      "into Intelligent Solutions.",
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "site-footer__links",
                children: [
                  _jsxs("div", {
                    children: [
                      _jsx("span", { className: "footer-label", children: "EXPLORE" }),
                      _jsx("a", { href: "#how-it-works", children: "How it works" }),
                      _jsx("a", { href: "#services", children: "Service areas" }),
                    ],
                  }),
                  _jsxs("div", {
                    children: [
                      _jsx("span", { className: "footer-label", children: "PLATFORM" }),
                      _jsx(Link, { to: "/login", children: "Sign-in preview" }),
                      _jsx(Link, {
                        to: "/workspace",
                        search: { view: "overview" },
                        children: "Citizen workspace",
                      }),
                      _jsx(Link, { to: "/admin", children: "City dashboard" }),
                      _jsx(Link, {
                        to: "/workspace",
                        search: { view: "officer" },
                        children: "Officer preview",
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    children: [
                      _jsx("span", { className: "footer-label", children: "BUILT FOR" }),
                      _jsx("span", { children: "Karachi, Pakistan" }),
                      _jsx("span", { children: "People-first civic action" }),
                      _jsx("span", { children: "Contact details coming soon" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          _jsxs("div", {
            className: "site-footer__bottom",
            children: [
              _jsx("span", { children: "\u00A9 2026 CIVIX AI" }),
              _jsx("span", { children: "Thoughtfully designed for a city in motion." }),
              _jsxs("details", {
                className: "footer-legal",
                children: [
                  _jsxs("summary", {
                    children: ["Privacy & terms ", _jsx(ChevronRight, { size: 12 })],
                  }),
                  _jsx("p", {
                    children:
                      "CIVIX AI is a frontend demonstration. Account and report data are not transmitted or stored by this preview.",
                  }),
                ],
              }),
              _jsxs("span", {
                className: "footer-location",
                children: [_jsx(MapPin, { size: 13 }), " KARACHI"],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
