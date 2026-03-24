"use client";
import { configure } from "onedollarstats";
import { useEffect } from "react";

export default function Analytics() {
  useEffect(() => {
    configure({ hostname: "apoorva.studio", devmode: false });
  }, []);

  return null;
}
