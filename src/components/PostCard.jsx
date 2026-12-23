export default function PostCard({ post, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(post)}>
      <h2>{post.title}</h2>
      <p>{post.body.slice(0, 80)}…</p>
    </button>
  )
}
