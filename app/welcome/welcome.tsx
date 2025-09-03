import { Link } from "react-router";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import { useGetPostsQuery } from "~/core/services/posts";

export function Welcome() {
  const routeLinks = [
    { to: "posts", label: "Posts" },
    { to: "albums", label: "Albums" },
  ];

  return (
    <>
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            <img
              src={logoLight}
              alt="React Router"
              className="block w-full dark:hidden"
            />
            <img
              src={logoDark}
              alt="React Router"
              className="hidden w-full dark:block"
            />
          </div>
        </header>
        <div className="flex gap-4">
          {routeLinks.map((link) => (
            <Link to={link.to}>{link.label}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
