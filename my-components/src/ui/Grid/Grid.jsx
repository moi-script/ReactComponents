export function Grid({ columns = 2, gap = "1rem", style = {}, children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap,
        ...style
      }}
    >
      {children}
    </div>
  );
}
