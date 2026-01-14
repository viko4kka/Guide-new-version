import NavigationTabBtn from "./NavigationTabBtn";

const navigationItems = [
  { number: 1, path: "/triangle" },
  { number: 2, path: "/mesh" },
  { number: 3, path: "/transform" },
  { number: 4, path: "/lighting" },
  { number: 5, path: "/texturing" },
  { number: 6, path: "/camera" },
  { number: 7, path: "/shader" },
];

export default function Navigation() {
  return (
    <div className="mx-auto flex max-w-6xl flex-row gap-x-1 sm:gap-x-4 sm:text-lg md:flex-col md:items-center md:justify-center md:gap-y-5">
      {navigationItems.map((item) => (
        <NavigationTabBtn
          key={item.number}
          number={item.number}
          path={item.path}
        />
      ))}
    </div>
  );
}
