import type { VoteType } from "../../types/votes";
import css from "./VoteOptions.module.css";
import clsx from "clsx";

export interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

export default function VoteOptions({
  onVote,
  onReset,
  canReset,
}: VoteOptionsProps) {
  const options: VoteType[] = ["good", "neutral", "bad"];

  return (
    <div className={css.container}>
      {options.map((type) => (
        <button
          key={type}
          className={clsx(css.button, css[type])}
          onClick={() => onVote(type)}
        >
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
      ))}

      {canReset && (
        <button className={clsx(css.button, css.reset)} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}
