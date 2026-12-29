"use client";

import { usePathname } from "next/navigation";

export function Otto() {
  const path = usePathname();
  if (path === "/admin" || path.startsWith("/admin/")) return null;

  // OTTO requires a synchronous script in the original document head.
  return (
    // eslint-disable-next-line @next/next/no-sync-scripts
    <script
      {...{ nowprocket: "", "nitro-exclude": "" }}
      type="text/javascript"
      id="sa-dynamic-optimization"
      data-uuid="98e96640-1253-400d-b496-4d0e025d79da"
      src="https://dashboard.searchatlas.com/scripts/dynamic_optimization.js"
    ></script>
  );
}
