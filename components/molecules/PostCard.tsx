import type { Post } from "@/lib/types/post";
import { Button } from "@/components/atoms/Button";

type Props = {
  post: Post;
  onEdit?: (post: Post) => void;
  onDelete?: (post: Post) => void;
};

export function PostCard({ post, onEdit, onDelete }: Props) {
  return (
    <article className="bg-surface border border-border/60 rounded-lg p-6">
      <h3 className="text-text text-lg font-semibold line-clamp-1">{post.title}</h3>

      <p className="text-muted mt-2 text-base line-clamp-3">{post.body}</p>

      {(onEdit || onDelete) && (
        <div className="mt-4 flex gap-2">
          {onEdit && (
            <Button variant="secondary" onClick={() => onEdit(post)}>
              Edit
            </Button>
          )}
          {onDelete && <Button variant="danger" onClick={() => onDelete(post)}>Delete</Button>}
        </div>
      )}
    </article>
  );
}
