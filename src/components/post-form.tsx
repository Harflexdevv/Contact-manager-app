"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { Alert, AlertDescription } from "./ui/alert"
import { AlertCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog"
import type { CreatePostRequest, Post, UpdatePostRequest } from "../types/post"

interface PostFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (postData: CreatePostRequest | UpdatePostRequest) => Promise<void>
  editingPost?: Post | null
  isSubmitting?: boolean
}

export function PostForm({ isOpen, onClose, onSubmit, editingPost, isSubmitting }: PostFormProps) {
  // Local state for form fields and validation errors
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)

  // Populate form fields when editing an existing post
  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title)
      setBody(editingPost.body)
    } else {
      setTitle("")
      setBody("")
    }
    setValidationError(null)
  }, [editingPost, isOpen])

  // Validate form inputs before submission
  const validateForm = (): boolean => {
    if (!title.trim()) {
      setValidationError("Title is required")
      return false
    }
    if (title.trim().length < 3) {
      setValidationError("Title must be at least 3 characters long")
      return false
    }
    if (!body.trim()) {
      setValidationError("Body is required")
      return false
    }
    if (body.trim().length < 10) {
      setValidationError("Body must be at least 10 characters long")
      return false
    }
    setValidationError(null)
    return true
  }

  // Handle form submission (create or update a post)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Prevent submission if validation fails
    if (!validateForm()) {
      return
    }

    // Build the payload depending on create or update
    const postData = editingPost
      ? ({
          id: editingPost.id,
          title: title.trim(),
          body: body.trim(),
          userId: editingPost.userId,
        } as UpdatePostRequest)
      : ({
          title: title.trim(),
          body: body.trim(),
          userId: 1, // Default user ID for demo purposes
        } as CreatePostRequest)

    // Call the parent onSubmit handler
    await onSubmit(postData)

    // Reset form after submission
    setTitle("")
    setBody("")
    setValidationError(null)
  }

  // Handle closing the dialog and reset state
  const handleClose = () => {
    setTitle("")
    setBody("")
    setValidationError(null)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          {/* Dialog title and description depending on mode */}
          <DialogTitle>{editingPost ? "Edit Post" : "Create New Post"}</DialogTitle>
          <DialogDescription>
            {editingPost ? "Update your post details below." : "Fill in the details to create a new post."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Validation error alert */}
          {validationError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          {/* Title input field */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (validationError) setValidationError(null)
              }}
              placeholder="Enter post title..."
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Body textarea field */}
          <div className="space-y-2">
            <Label htmlFor="body">Body</Label>
            <Textarea
              id="body"
              value={body}
              onChange={(e) => {
                setBody(e.target.value)
                if (validationError) setValidationError(null)
              }}
              placeholder="Write your post content..."
              rows={4}
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Form action buttons */}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : editingPost ? "Update Post" : "Create Post"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
