import { Layout } from "~/root";
import type { Route } from "./+types/albums";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Albums" },
    { name: "description", content: "Albums of all users" },
  ];
}

export default function Album() {
  return (
    <Layout>
      <div>Album</div>
    </Layout>
  );
}
