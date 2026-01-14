import { Link, useLocation } from "react-router";

interface NavigationTabBtnProps {
  number: number;
  path: string;
}

export default function NavigationTabBtn({
  number,
  path,
}: NavigationTabBtnProps) {
  const location = useLocation();
  const isActive =
    location.pathname === path ||
    (path === "/triangle" && location.pathname === "/");

  return (
    <div className="flex items-center justify-center gap-y-4">
      <Link
        to={path}
        className={`450:h-12 450:w-12 flex h-9 w-9 items-center justify-center rounded-lg font-light transition-all duration-300 md:h-16 md:w-16 md:text-xl ${
          isActive
            ? "bg-second-black inset-shadow-greenBtn border-main-green text-main-green border-1"
            : "bg-second-black text-black-hover hover:text-main-green hover:border-main-green hover:inset-shadow-greenBtn hover:border-1"
        } `}
      >
        {number}
      </Link>
    </div>
  );
}
