import { useState } from 'react'
import useFetch from './useFetch.js'
import PostCard from './components/PostCard.jsx'
import PostDetail from './components/PostDetail.jsx'
import Spinner from './components/Spinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

export const API = 'https://jsonplaceholder.typicode.com'

export default function App() {
  const { data: posts, loading, error, retry } = useFetch(`${API}/posts`)
  const [selected, setSelected] = useState(null)

  const open = (post) => {
    setSelected(post)
    window.scrollTo(0, 0)
  }

  return (
    <main>
      <h1>Blog Posts</h1>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && posts && (
        selected ? (
          <PostDetail post={selected} onBack={() => setSelected(null)} />
        ) : (
          <div className="grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onOpen={open} />
            ))}
          </div>
        )
      )}
    </main>
  )
}
