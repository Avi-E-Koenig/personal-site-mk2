// Templates remount on every navigation, so `.page-enter` replays per page.
// It only animates on Back/Forward (see components/PopNavFlag.tsx); link
// navigations use the View Transition crossfade instead.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>
}
