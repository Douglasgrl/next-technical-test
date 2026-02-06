"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/lib/types/post";
import { Button } from "@/components/atoms/Button";
import { PostList } from "@/components/organisms/PostList";
import { PostForm } from "@/components/molecules/PostForm";
import { createPost, deletePost, updatePost } from "@/lib/api/posts";

type Props = {
  initialPosts: Post[];
};

export function PostsCrud({ initialPosts }: Props) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [editing, setEditing] = useState<Post | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);

  const formInitial = useMemo(() => {
    if (editing) return { title: editing.title, body: editing.body };
    return undefined;
  }, [editing]);

  async function handleCreate(values: { title: string; body: string }) {
    setLoading(true);
    try {
      const created = await createPost({ userId: 1, ...values });

      const local: Post = {
        ...created,
        id: Date.now(),
      };

      setPosts((prev) => [local, ...prev]);
      setIsCreating(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(values: { title: string; body: string }) {
    if (!editing) return;

    setLoading(true);
    try {
      await updatePost(editing.id, values);

      setPosts((prev) =>
        prev.map((p) => (p.id === editing.id ? { ...p, ...values } : p)),
      );
      setEditing(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(post: Post) {
    const ok = confirm("Delete this post?");
    if (!ok) return;

    setLoading(true);
    try {
      await deletePost(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Technical Test
          </h1>
          <p className="text-muted mt-1">ePayco</p>
        </div>

        {!isCreating && !editing && (
          <Button onClick={() => setIsCreating(true)} disabled={loading}>
            New post
          </Button>
        )}
      </div>

      {(isCreating || editing) && (
        <PostForm
          mode={editing ? "edit" : "create"}
          initial={formInitial}
          loading={loading}
          onCancel={() => {
            setIsCreating(false);
            setEditing(null);
          }}
          onSubmit={editing ? handleUpdate : handleCreate}
        />
      )}
      {posts.length === 0 ? (
        <div className="bg-surface border border-border/50 rounded-xl p-8 text-center">
          <p className="text-text font-medium">No posts yet</p>
          <p className="text-muted mt-1">
            Create the first post to get started.
          </p>
        </div>
      ) : (
        <PostList
          posts={posts}
          onEdit={(p) => {
            setIsCreating(false);
            setEditing(p);
          }}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
