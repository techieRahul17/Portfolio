import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

/**
 * The site's social card — what a recruiter sees when the link is pasted into
 * LinkedIn, WhatsApp, Slack or an email.
 *
 * This is the file convention rather than a route handler: Next renders it to
 * a PNG at build time and injects the `og:image` / `twitter:image` tags on
 * every route that doesn't override it. That makes it a prerendered asset
 * instead of an on-demand render — faster, and it can't fail at request time.
 *
 * `next/og` supports a narrow subset of CSS: flexbox only, every element that
 * has more than one child needs an explicit `display`, no custom properties,
 * and radial gradients only with explicit colour stops (`closest-side` renders
 * as a hard-edged blob). Everything below is written out literally.
 */
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#e8ff4f";
const FG = "#f3f3f6";
const MUTED = "#9a9aae";

const facts = [
  ["ex-Amazon", "SDE Intern"],
  ["3× winner", "Hackathons & expos"],
  ["Three.js · GSAP", "3D & motion"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07070a",
          // Soft glows, echoing the hero. As background layers rather than
          // positioned circles, which the renderer clips with a hard edge.
          backgroundImage:
            "radial-gradient(circle at 92% 4%, rgba(110,91,255,0.40) 0%, rgba(110,91,255,0.10) 30%, rgba(110,91,255,0) 55%), radial-gradient(circle at 2% 110%, rgba(232,255,79,0.14) 0%, rgba(232,255,79,0) 40%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* top line */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: ACCENT, marginRight: 16 }} />
            <div style={{ fontSize: 22, color: MUTED, letterSpacing: 5 }}>OPEN TO FRONTEND & SDE ROLES</div>
          </div>
          <div style={{ fontSize: 22, color: MUTED, letterSpacing: 5 }}>CHENNAI, IN</div>
        </div>

        {/* name + role */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ display: "flex", fontSize: 150, color: FG, lineHeight: 1, letterSpacing: -7 }}>RAHUL</div>
            <div style={{ display: "flex", fontSize: 150, color: ACCENT, lineHeight: 1, letterSpacing: -7, marginLeft: 36 }}>
              V S
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 38, color: FG, marginTop: 26, lineHeight: 1.25 }}>
            Frontend developer building 3D, motion-driven interfaces.
          </div>
        </div>

        {/* facts */}
        <div style={{ display: "flex", borderTop: "1px solid #2b2b38", paddingTop: 28 }}>
          {facts.map(([big, small], i) => (
            <div
              key={big}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                paddingLeft: i === 0 ? 0 : 32,
                borderLeft: i === 0 ? "none" : "1px solid #2b2b38",
              }}
            >
              <div style={{ display: "flex", fontSize: 30, color: i === 0 ? ACCENT : FG }}>{big}</div>
              <div style={{ display: "flex", fontSize: 20, color: MUTED, marginTop: 6, letterSpacing: 3 }}>
                {small.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
