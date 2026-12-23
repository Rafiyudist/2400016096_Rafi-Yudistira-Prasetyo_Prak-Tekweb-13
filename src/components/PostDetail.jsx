import useFetch from '../useFetch.js'
import { API } from '../App.jsx'
import Spinner from './Spinner.jsx'
import ErrorMessage from './ErrorMessage.jsx'

export default function PostDetail({ post, onBack }) {
  const { data: comments, loading, error, retry } = useFetch(`${API}/posts/${post.id}/comments`)

  return (
    <article>
      <button className="btn" onClick={onBack}>Kembali ke daftar</button>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <h3>Komentar</h3>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && comments?.map((c) => (
        <div className="comment" key={c.id}>
          <strong>{c.name}</strong>
          <small>{c.email}</small>
          <p>{c.body}</p>
        </div>
      ))}
    </article>
  )
}
