export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error" role="alert">
      <p>Gagal memuat data: {message}</p>
      <button className="btn" onClick={onRetry}>Coba Lagi</button>
    </div>
  )
}
