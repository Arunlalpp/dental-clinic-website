/** Re-mounts on every navigation, so each page fades up like the reference's page transitions. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
