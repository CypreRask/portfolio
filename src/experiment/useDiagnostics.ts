import { useEffect } from "react";

// Opt-in, local-only diagnostics; never sent to a server.
export function useDiagnostics() {
  useEffect(() => {
    if (
      !import.meta.env.DEV &&
      !new URLSearchParams(location.search).has("diagnostics")
    )
      return;
    const metrics = {
      fcpMs: 0,
      lcpMs: 0,
      cls: 0,
      longTasks: 0,
      maxLongTaskMs: 0,
    };
    const observers: PerformanceObserver[] = [];
    const publish = () => {
      document.documentElement.dataset.experienceMetrics =
        JSON.stringify(metrics);
    };
    for (const type of [
      "paint",
      "largest-contentful-paint",
      "layout-shift",
      "longtask",
    ]) {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === "first-contentful-paint")
            metrics.fcpMs = Math.round(entry.startTime);
          if (entry.entryType === "largest-contentful-paint")
            metrics.lcpMs = Math.round(entry.startTime);
          if (entry.entryType === "layout-shift") {
            const shift = entry as PerformanceEntry & {
              hadRecentInput: boolean;
              value: number;
            };
            if (!shift.hadRecentInput) metrics.cls += shift.value;
          }
          if (entry.entryType === "longtask") {
            metrics.longTasks++;
            metrics.maxLongTaskMs = Math.max(
              metrics.maxLongTaskMs,
              Math.round(entry.duration),
            );
          }
        }
        publish();
      });
      observer.observe({ type, buffered: true });
      observers.push(observer);
    }
    publish();
    return () => {
      for (const observer of observers) observer.disconnect();
    };
  }, []);
}
