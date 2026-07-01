import { animated, useSpring } from "@react-spring/web";
import { Outlet } from "react-router-dom";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppLayout(): JSX.Element {
  const contentSpring = useSpring({
    from: { opacity: 0, transform: "translateY(6px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 280, friction: 24 },
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <Sidebar />
      <div className="min-h-screen lg:pl-72">
        <Header />
        <animated.main style={contentSpring} className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </animated.main>
      </div>
    </div>
  );
}
