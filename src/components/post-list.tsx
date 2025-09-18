import { PostCard } from "./post-card"
import type { Post } from "../types/post"

interface PostListProps {
  posts: Post[]
  onEdit: (post: Post) => void
  onDelete: (post: Post) => void
  isLoading?: boolean
}

export function PostList({ posts, onEdit, onDelete, isLoading }: PostListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-lg h-32"></div>
          </div>
        ))}
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No posts found</p>
        <p className="text-sm text-muted-foreground mt-2">Create your first post to get started</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
