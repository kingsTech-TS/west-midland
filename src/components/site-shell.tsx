import ScrollToTop from "@/components/scroll-to-top"

/** Page wrapper. The explorer renders its own sidebar, header and footer. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ScrollToTop />
    </>
  )
}
