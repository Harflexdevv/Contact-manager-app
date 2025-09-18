"use client"

import { useState, useEffect } from "react"
import { PostForm } from "./post-form"
import { DeleteConfirmationDialog } from "./delete-confirmation-dialog"
import { Button } from "./ui/button"
import { Alert, AlertDescription } from "./ui/alert"
import { Plus, AlertCircle, X } from "lucide-react"
import type { Post, CreatePostRequest, UpdatePostRequest } from "../types/post"
import { PostList } from "./post-list"
import { createPost, deletePost, fetchPosts, updatePost } from "../lib/api"
import toast from "react-hot-toast"

export function PostManager() {
  // State for managing posts
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // State for create/edit form
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)

  // State for delete confirmation dialog
  const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; post: Post | null }>({
    isOpen: false,
    post: null,
  })
  const [isDeleting, setIsDeleting] = useState(false)

  // Load posts on mount
  useEffect(() => {
    loadPosts()
  }, [])

  // Fetch posts from API
  const loadPosts = async () => {
    setIsLoading(true)
    setError(null)

    const result = await fetchPosts(10)

    if (result.error) {
      setError(result.error)
      toast.error("Failed to load posts. Please try again.")
    } else if (result.data) {
      setPosts(result.data)
    }

    setIsLoading(false)
  }

  // Open form for editing
  const handleEdit = (post: Post) => {
    setEditingPost(post)
    setIsFormOpen(true)
  }

  // Open delete confirmation dialog
  const handleDelete = (post: Post) => {
    setDeleteDialog({ isOpen: true, post })
  }

  // Confirm deletion
  const handleDeleteConfirm = async () => {
    if (!deleteDialog.post) return

    setIsDeleting(true)
    const result = await deletePost(deleteDialog.post.id)

    if (result.error) {
      toast.error("Failed to delete post. Please try again.")
    } else {
      // Remove deleted post from local state
      setPosts((prev) => prev.filter((post) => post.id !== deleteDialog.post!.id))
      setDeleteDialog({ isOpen: false, post: null })
      toast.success("Post removed successfully.")
    }

    setIsDeleting(false)
  }

  // Cancel delete dialog
  const handleDeleteCancel = () => {
    setDeleteDialog({ isOpen: false, post: null })
  }

  // Open form for adding new post
  const handleAddPost = () => {
    setEditingPost(null)
    setIsFormOpen(true)
  }

  // Handle create or update post submission
  const handleFormSubmit = async (postData: CreatePostRequest | UpdatePostRequest) => {
    setIsSubmitting(true)

    if ("id" in postData) {
      // Update existing post
      const result = await updatePost(postData as UpdatePostRequest)

      if (result.error) {
        toast.error("Failed to update post.")
      } else if (result.data) {
        // Replace updated post in local state
        setPosts((prev) => prev.map((post) => (post.id === result.data!.id ? result.data! : post)))
        setIsFormOpen(false)
        setEditingPost(null)
        toast.success("Post updated successfully.")
      }
    } else {
      // Create new post
      const result = await createPost(postData as CreatePostRequest)

      if (result.error) {
        toast.error("Failed to create post. Please try again.")
      } else if (result.data) {
        // Prepend new post to the list
        setPosts((prev) => [result.data!, ...prev])
        setIsFormOpen(false)
        toast.success("Post created successfully.")
      }
    }

    setIsSubmitting(false)
  }

  // Close form and reset editing state
  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingPost(null)
  }

  // Clear error message
  const dismissError = () => {
    setError(null)
  }

  // Show error fallback UI
  if (error) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>Error: {error}</span>
            <Button variant="ghost" size="sm" onClick={dismissError} className="h-auto p-1">
              <X className="h-4 w-4" />
              <span className="sr-only">Dismiss error</span>
            </Button>
          </AlertDescription>
        </Alert>
        <div className="text-center py-8">
          <Button onClick={loadPosts} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Add Post button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Posts</h2>
        <Button onClick={handleAddPost} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Post
        </Button>
      </div>

      {/* List of posts */}
      <PostList posts={posts} onEdit={handleEdit} onDelete={handleDelete} isLoading={isLoading} />

      {/* Post creation/edit form */}
      <PostForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        editingPost={editingPost}
        isSubmitting={isSubmitting}
      />

      {/* Delete confirmation dialog */}
      <DeleteConfirmationDialog
        isOpen={deleteDialog.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        postTitle={deleteDialog.post?.title || ""}
        isDeleting={isDeleting}
      />
    </div>
  )
}
