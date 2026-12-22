"use client";
import { useRef } from "react";
import { X } from "lucide-react";

type Props = {
  title: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};
export default function Dialog({ title, trigger, children, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="dialogBody">
          <button
            className="close"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <h2>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}
