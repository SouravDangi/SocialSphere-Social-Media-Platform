// Server-side ImageKit upload using the v1 multipart REST API.
export async function uploadMedia(file) {
  const key = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!key) throw new Error('ImageKit private key is missing');
  const form = new FormData();
  const filename = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_') || 'media';
  form.append('file', new Blob([file.buffer], { type: file.mimetype }), filename);
  form.append('fileName', filename);
  form.append('folder', '/socialsphere');
  form.append('useUniqueFileName', 'true');
  const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(key + ':').toString('base64') },
    body: form,
    signal: AbortSignal.timeout(90000)
  });
  if (!response.ok) throw new Error(`ImageKit upload failed (${response.status})`);
  const result = await response.json();
  if (!result.url || !result.fileId) throw new Error('Invalid ImageKit response');
  return { url: result.url, fileId: result.fileId };
}
