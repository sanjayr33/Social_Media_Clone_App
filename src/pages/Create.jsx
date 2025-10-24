import { useState } from 'react'
import { useStore } from '../state/store.js'

export default function Create(){
  const { createPost } = useStore()
  const [image, setImage] = useState('')
  const [caption, setCaption] = useState('')

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [fileSize, setFileSize] = useState(0)
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 })
  const CAPTION_MAX = 2200
  const MAX_FILE_BYTES = 5 * 1024 * 1024 // 5MB

  const formatSize = (bytes) => {
    if (!bytes) return ''
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const handleFile = (file) => {
    setError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('File is too large. Max 5MB.')
      return
    }

    setFileName(file.name)
    setFileSize(file.size)

    const reader = new FileReader()
    reader.onload = () => {
      setImage(reader.result)
      // extract image dimensions
      const img = new Image()
      img.onload = () => setDimensions({ w: img.width, h: img.height })
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) handleFile(file)
  }

  const onDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => setIsDragging(false)

  const doReset = () => {
    setImage('')
    setCaption('')
    setFileName('')
    setFileSize(0)
    setDimensions({ w: 0, h: 0 })
    setError('')
  }

  const onShare = async () => {
    if (!image) return
    setUploading(true)
    setError('')
    try {
      await Promise.resolve(createPost(image, caption))
      doReset()
    } catch (err) {
      setError(err?.message || 'Failed to create post.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h2>Create new post</h2>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        style={{
          display: 'grid',
          gap: 12,
          padding: 12,
          borderRadius: 8,
          border: isDragging ? '2px dashed #007bff' : '1px solid #ddd',
          background: isDragging ? '#f7fbff' : 'transparent',
        }}
      >
        <label style={{ display: 'block' }}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFile(e.target.files?.[0])}
            style={{ display: 'none' }}
            aria-label="Choose image"
          />
          <div
            className="btn"
            style={{ display: 'inline-block', cursor: 'pointer' }}
            onClick={(e) => {
              // open file picker by clicking the hidden input
              const input = e.currentTarget.parentElement.querySelector('input[type="file"]')
              input?.click()
            }}
          >
            Choose image
          </div>
          <small style={{ marginLeft: 8, color: '#666' }}>
            or drag & drop here
          </small>
        </label>

        {fileName && (
          <div style={{ fontSize: 13, color: '#444' }}>
            <strong>{fileName}</strong> • {formatSize(fileSize)} {dimensions.w ? `• ${dimensions.w}×${dimensions.h}px` : null}
          </div>
        )}

        {image && (
          <div style={{ width: '100%', borderRadius: 8, overflow: 'hidden', background: '#fafafa', border: '1px solid #eee' }}>
            <img src={image} alt="preview" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
          </div>
        )}

        <textarea
          className="input"
          rows={4}
          placeholder="Write a caption..."
          value={caption}
          onChange={(e) => {
            if (e.target.value.length <= CAPTION_MAX) setCaption(e.target.value)
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <small style={{ color: caption.length > CAPTION_MAX ? 'red' : '#666' }}>
            {caption.length}/{CAPTION_MAX}
          </small>
          <div className="flex" style={{ gap: 8 }}>
            <button
              className="btn"
              onClick={onShare}
              disabled={!image || uploading || !!error}
              title={!image ? 'Add an image first' : uploading ? 'Uploading...' : 'Share post'}
            >
              {uploading ? 'Sharing...' : 'Share'}
            </button>
            <button
              className="btn ghost"
              onClick={doReset}
              disabled={uploading}
            >
              Reset
            </button>
          </div>
        </div>

        {error && <div style={{ color: 'crimson', fontSize: 13 }}>{error}</div>}
      </div>
    </div>
  )
}
