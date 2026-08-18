import Icon from "../Icons/Icons";
import "./DeleteConfirmModal.css";

export default function DeleteConfirmModal({
  transaction,
  onClose,
  onConfirm,
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <div className="delete-icon">
          <Icon name="trash" size={22} />
        </div>
        <h2 id="delete-title">Delete transaction?</h2>
        <p className="delete-title-line" title={transaction.title}>
          “{transaction.title}”
        </p>
        <p className="delete-description">
          This transaction will be removed permanently. This action can’t be
          undone.
        </p>
        <div className="modal-actions confirm-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="danger-button" onClick={onConfirm}>
            <Icon name="trash" size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
