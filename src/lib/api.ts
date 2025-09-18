import type { Post, CreatePostRequest, UpdatePostRequest, ApiResponse } from "../types/post"

const API_BASE_URL = "https://jsonplaceholder.typicode.com"

// API error handler
const handleApiError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return "An unexpected error occurred"
}

// Fetch posts
export const fetchPosts = async (limit = 10): Promise<ApiResponse<Post[]>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts?_limit=${limit}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.statusText}`)
    }
    const data: Post[] = await response.json()
    return { data }
  } catch (error) {
    return { error: handleApiError(error) }
  }
}

// Create a new post
export const createPost = async (postData: CreatePostRequest): Promise<ApiResponse<Post>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    })

    if (!response.ok) {
      throw new Error(`Failed to create post: ${response.statusText}`)
    }

    const data: Post = await response.json()
    return { data }
  } catch (error) {
    return { error: handleApiError(error) }
  }
}

// Update an existing post
export const updatePost = async (postData: UpdatePostRequest): Promise<ApiResponse<Post>> => {
  try {
    // If post is "fake" (id > 100), just return it without calling API
    if (postData.id > 100) {
      return { data: postData }
    }

    const response = await fetch(`${API_BASE_URL}/posts/${postData.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    })

    if (!response.ok) {
      throw new Error("Failed to update post")
    }

    const data: Post = await response.json()
    return { data }
  } catch (error) {
    return { error: (error as Error).message }
  }
}



// Delete a post
export const deletePost = async (id: number): Promise<ApiResponse<boolean>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      throw new Error(`Failed to delete post: ${response.statusText}`)
    }

    return { data: true }
  } catch (error) {
    return { error: handleApiError(error) }
  }
}
