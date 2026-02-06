import { getPosts } from "@/lib/api/posts";
import { PostsCrud } from "@/components/organisms/PostsCrud";

export default async function Home() {
  const posts = await getPosts();

  console.log(posts);

  return (
    <main className="min-h-screen bg-bg text-text">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <PostsCrud initialPosts={posts.slice(0, 9)} />
      </div>
    </main>
  );
}
