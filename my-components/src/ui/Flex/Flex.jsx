export function Flex({
  children,
  gap = "10px",
  justify = "flex-start",
  align = "flex-start",
  direction = "row",
  wrap = "nowrap",
  ...props
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        justifyContent: justify,
        alignItems: align,
        gap,
        flexWrap: wrap,
        ...props.style
      }}
      {...props}
    >
      {children}
    </div>
  );
}
