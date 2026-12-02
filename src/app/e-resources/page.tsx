import type { Metadata } from "next"
import SiteShell from "@/components/site-shell"
import ResourcesExplorer from "@/components/resources-explorer"

export const metadata: Metadata = {
  title: "E-Resources",
}

export default function EResourcesPage() {
  return (
    <SiteShell>
      <ResourcesExplorer />
    </SiteShell>
  )
}
