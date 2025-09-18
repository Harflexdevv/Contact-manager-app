"use client"

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Pencil, Trash2 } from "lucide-react"
import type { Post } from "../types/post"

interface PostCardProps {
  post: Post
  onEdit: (post: Post) => void
  onDelete: (post: Post) => void
}

export function PostCard({ post, onEdit, onDelete }: PostCardProps) {
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg leading-tight text-balance">{post.title}</CardTitle>

          {/* Action buttons (edit & delete) */}
          <div className="flex gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(post)} // trigger edit handler
              className="h-8 w-8 p-0"
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Edit post</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(post)} // trigger delete handler
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete post</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-pretty">{post.body}</p>

        <div className="mt-3 text-xs text-muted-foreground">
          Post ID: {post.id} • User ID: {post.userId}
        </div>
      </CardContent>
    </Card>
  )
}
