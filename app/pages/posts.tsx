import type { Route } from "./+types/albums";
import { useGetPostsQuery } from "~/core/services/posts";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Posts" },
    { name: "description", content: "Posts of all users" },
  ];
}

export default function Posts() {
  const { data, isLoading, error } = useGetPostsQuery();

  return (
    <section>
      <h1 className="mb-2">Posts</h1>
      <div className="flex flex-col gap-4">
        {isLoading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>Error loading posts</p>
        ) : (
          data?.map((post) => (
            <div key={post.id}>
              <h2 className="mb-1">{post.title}</h2>
              <p>{post.body}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
