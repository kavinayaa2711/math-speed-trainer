import { Outlet, ScrollRestoration } from "react-router-dom";

/** Root layout — renders child routes via Outlet */
export function AppShell() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}
