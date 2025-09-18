import { Toaster } from "react-hot-toast"
import { PostManager } from "./components/post-manager"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Post Manager</h1>
          <PostManager/>
        </div>
      </main>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}

export default App
