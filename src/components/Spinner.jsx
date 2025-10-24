export default function Spinner() {
  return (
    <div className="center" style={{ minHeight: 160 }}>
      <div className="spinner" aria-label="Loading" role="status" />
      <style>{`
        .spinner{width:28px;height:28px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--primary);animation:spin .8s linear infinite}
        @keyframes spin{to{transform:rotate(360deg)}}
      `}</style>
    </div>
  )
}
