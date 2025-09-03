import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("layout.tsx", [
    index("routes/home.tsx"),
    route("albums", "pages/albums.tsx"),
    route("posts", "pages/posts.tsx"),
  ]),
] satisfies RouteConfig;
