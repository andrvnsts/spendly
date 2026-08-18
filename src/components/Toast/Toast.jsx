import Icon from "../Icons/Icons";
import "./Toast.css";

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <span>
        <Icon name="check" size={15} />
      </span>
      {message}
    </div>
  );
}
