import type { CardType } from "../types";

type CardProps = {
  card: CardType;
  onClick: (card: CardType) => void;
};

export const Card = ({ card, onClick }: CardProps) => {
  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""} ${
        card.isMatched ? "matched" : ""
      }`}
      onClick={() => onClick(card)}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  );
};