import type { ReactNode } from "react";
import { IoCloseOutline } from "react-icons/io5";

interface MessageProps {
  children: ReactNode;
  onClose: () => void;
}

export default function Intro({ children, onClose }: MessageProps) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/50 p-6 text-white backdrop-blur-sm">
      <div className="relative max-w-lg rounded-2xl bg-white/10 p-6 text-center shadow-lg">
        <p className="text-left tracking-wide text-white/80">{children}</p>
        <span
          onClick={onClose}
          className="absolute top-2 right-2 cursor-pointer text-white"
        >
          <IoCloseOutline />
        </span>
      </div>
    </div>
  );
}
