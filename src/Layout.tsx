import Hamburger from "hamburger-react";
import Navigation from "./ui/Navigation";
import { useState } from "react";
import { Outlet } from "react-router";
import { AnimatePresence } from "motion/react";

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-mainBlack flex h-screen flex-col">
      <header>
        <h1 className="text-mainWhite/80 py-4 text-center text-2xl font-medium tracking-wide">
          Interactive 3D Guide
        </h1>
      </header>

      <div className="450:px-6 flex items-center justify-center px-1 md:hidden">
        <Hamburger
          toggled={isOpen}
          toggle={setIsOpen}
          size={22}
          direction="left"
          duration={0.4}
          color="#616083"
        />

        <AnimatePresence initial={false}>
          <div className="flex flex-1 justify-center">
            {isOpen && <Navigation />}
          </div>
        </AnimatePresence>
      </div>

      <div className="flex h-full flex-1 flex-col md:flex-row">
        <aside className="hidden md:flex md:h-full md:w-48 md:items-center md:justify-center">
          <Navigation />
        </aside>

        <main className="h-full flex-1 overflow-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
