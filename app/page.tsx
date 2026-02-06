import { getPosts } from "@/lib/api/posts";
import { PostList } from "@/components/organisms/PostList";

export default async function Home() {
  const posts = await getPosts();

  console.log(posts);

  return (
    <main className="min-h-screen bg-bg text-text">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold">Tecnical Test</h1>
          <p className="text-muted text-xl mt-1">ePayco</p>
        </header>

        <PostList posts={posts.slice(0, 9)} />
      </div>
    </main>
  );
}
