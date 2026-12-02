export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`font-mono text-eyebrow uppercase ${light ? "text-pink-400" : "text-pink-deep"}`}>
      {children}
    </p>
  );
}
