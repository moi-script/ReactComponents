import './card.css';

export function Card({ children, padding = "20px" }) {
  return (
    <div className="ui-card" style={{ padding }}>
      {children}
    </div>
  );
}
