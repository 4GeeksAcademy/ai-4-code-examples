"use client";

import { useState } from "react";
import "./Alert.css";

type SeverityType = "success" | "warning" | "danger" | "info" | undefined;

interface AlertData {
  title?: string;
  body?: string;
  severity?: SeverityType;
}

function Alert({
  title = "Warning!",
  body = "All your base are belong to us!",
  severity = "info",
}: AlertData) {
  // This is where the brains of the component is.
  const severityColors = (severity: SeverityType = undefined): string => {
    if (severity === "success") {
      return "bg-emerald-500/50 border-emerald-300";
    } else if (severity === "info") {
      return "bg-white/75 border-white text-slate-800";
    } else if (severity === "warning") {
      return "bg-amber-200/75 border-amber-300 text-slate-900";
    } else if (severity === "danger") {
      return "bg-red-800/75 border-red-500";
    }

    return "some sensible default classes";
  };

  const [display, setDisplay] = useState(true);

  return (
    // This is where the visible part of the component is.

    <section
      className={`alert-grid px-3 py-1 pb-2 border-solid border-2 rounded-lg mb-2 ${severityColors(severity)} ${display ? "grid" : "hidden"}`}
    >
      <h3 className="text-xl font-bold italic">{title}</h3>
      <p className="italic text-sm">{body}</p>
      <div className="cursor-pointer" onClick={() => setDisplay(false)}>
        ✕
      </div>
    </section>
  );
}

export default Alert;
