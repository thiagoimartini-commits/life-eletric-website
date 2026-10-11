import 'server-only'
import { put } from '@vercel/blob'
/** Server-side only. Call after authenticating and validating the uploaded file. */
export async function uploadFile(file: File) {
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    throw new Error('Vercel Blob is not configured')
  if (
    !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(
      file.type,
    ) ||
    file.size > 10 * 1024 * 1024
  )
    throw new Error('Unsupported image or image larger than 10 MB')
  return put(`uploads/${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`, file, {
    access: 'public',
    addRandomSuffix: true,
    contentType: file.type,
  })
}
