import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Multi-Persona Career Advisor Pro" },
      {
        name: "description",
        content:
          "Ask a career question and get sequential answers from multiple AI personas — coach, recruiter, psychologist, industry expert — plus a compared synthesis and personalized roadmap.",
      },
      { property: "og:title", content: "AI Multi-Persona Career Advisor Pro" },
      {
        property: "og:description",
        content:
          "Multiple AI advisors answer your career question one-by-one, then compare and build a personalized roadmap.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/career-advisor.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#0b1020", color: "#e8ecff", fontFamily: "system-ui, sans-serif" }}>
      <p>Loading Career Advisor…</p>
    </div>
  );
}
