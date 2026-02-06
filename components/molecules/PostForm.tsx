"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/lib/types/post";
import { Button } from "@/components/atoms/Button";

type Props = {
  initial?: Pick<Post, "title" | "body">;
  mode: "create" | "edit";
  onCancel?: () => void;
  onSubmit: (values: { title: string; body: string }) => Promise<void> | void;
  loading?: boolean;
};

export function PostForm({
  initial,
  mode,
  onCancel,
  onSubmit,
  loading,
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setBody(initial?.body ?? "");
    setError(null);
  }, [initial?.title, initial?.body]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !body.trim()) {
      setError("Title and body are required.");
      return;
    }

    await onSubmit({ title: title.trim(), body: body.trim() });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-border/60 rounded-lg p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">
          {mode === "create" ? "New post" : "Edit post"}
        </h2>

        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>

      <div className="mt-4 grid gap-3">
        <label className="grid gap-1">
          <span className="text-sm text-muted">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md bg-bg border border-border/60 px-3 py-2 text-text outline-none focus:ring-2 focus:ring-primary/40"
            placeholder="Post title"
            disabled={loading}
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm text-muted">Body</span>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="min-h-[120px] w-full resize-y rounded-md bg-bg border border-border/60 px-3 py-2 text-text outline-none focus:ring-2 focus:ring-primary/40"
            placeholder="Post body"
            disabled={loading}
          />
        </label>

        {error && <p className="text-sm text-danger">{error}</p>}

        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : mode === "create" ? "Create" : "Update"}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
