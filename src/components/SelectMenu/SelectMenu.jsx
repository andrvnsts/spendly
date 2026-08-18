import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../Icons/Icons";
import "./SelectMenu.css";

export default function SelectMenu({
  value,
  onChange,
  options,
  icon = null,
  className = "",
  ariaLabel = "Select option",
  footerLabel = "",
  onFooterAction = null,
  onRemoveOption = null,
}) {
  const [open, setOpen] = useState(false);
  const [layout, setLayout] = useState(null);
  const rootRef = useRef(null);
  const popoverRef = useRef(null);
  const current =
    options.find((option) => option.value === value) || options[0];

  const closeMenu = () => setOpen(false);
  const toggleMenu = () => {
    if (open) {
      closeMenu();
      return;
    }
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const optionHeight = 44;
    const paddingHeight = 14;
    const footerHeight = onFooterAction ? 50 : 0;
    const desiredHeight =
      options.length * optionHeight + paddingHeight + footerHeight;
    const longList = options.length > 6;
    const preferredHeight = Math.min(
      desiredHeight,
      longList ? 318 : desiredHeight,
    );
    const below = Math.max(0, window.innerHeight - rect.bottom - 10);
    const above = Math.max(0, rect.top - 10);
    const minUsefulHeight = 170;
    const placement =
      below >= Math.min(preferredHeight, minUsefulHeight) ||
      below >= above * 0.72
        ? "down"
        : "up";
    const available = Math.max(110, placement === "down" ? below : above);
    const popoverHeight = Math.min(preferredHeight, available);
    const optionsMaxHeight = Math.max(
      78,
      popoverHeight - paddingHeight - footerHeight,
    );
    const needsScroll = longList || desiredHeight > popoverHeight;
    const width = rect.width;
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, window.innerWidth - width - 8),
    );
    const top =
      placement === "down"
        ? rect.bottom + 7
        : Math.max(8, rect.top - 7 - popoverHeight);
    setLayout({
      top,
      left,
      width,
      popoverHeight,
      optionsMaxHeight,
      needsScroll,
      placement,
    });
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      const insideTrigger = rootRef.current?.contains(e.target);
      const insidePopover = popoverRef.current?.contains(e.target);
      if (!insideTrigger && !insidePopover) closeMenu();
    };
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    const onViewportChange = (e) => {
      if (e?.type === "scroll" && popoverRef.current?.contains(e.target))
        return;
      closeMenu();
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open]);

  const popover =
    open && layout
      ? createPortal(
          <div
            ref={popoverRef}
            className={`select-popover portal-popover ${layout.placement === "up" ? "opens-up" : "opens-down"}`}
            role="listbox"
            style={{
              top: layout.top,
              left: layout.left,
              width: layout.width,
              maxHeight: layout.popoverHeight,
            }}
          >
            <div
              className={`select-options-list ${layout.needsScroll ? "needs-scroll" : ""}`}
              style={{ maxHeight: layout.optionsMaxHeight }}
            >
              {options.map((option) => (
                <div
                  className={`select-option-row ${option.removable ? "removable" : ""}`}
                  key={option.value}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={option.value === value}
                    className={`select-option ${option.value === value ? "selected" : ""}`}
                    onClick={() => {
                      onChange(option.value);
                      closeMenu();
                    }}
                  >
                    <span>{option.label}</span>
                  </button>
                  {option.removable && onRemoveOption && (
                    <button
                      type="button"
                      className="select-option-remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveOption(option.value);
                      }}
                      aria-label={`Remove ${option.label}`}
                      title="Remove custom category"
                    >
                      <Icon name="close" size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {onFooterAction && (
              <button
                type="button"
                className="select-footer-action"
                onClick={() => {
                  closeMenu();
                  onFooterAction();
                }}
              >
                <Icon name="plus" size={15} />
                {footerLabel || "Add option"}
              </button>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      className={`select-menu ${className} ${open ? "open" : ""}`}
      ref={rootRef}
    >
      <button
        type="button"
        className="select-trigger"
        onClick={toggleMenu}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        {icon}
        <span>{current?.label}</span>
        <span className="select-chevron">
          <Icon name="chevronDown" size={15} />
        </span>
      </button>
      {popover}
    </div>
  );
}
