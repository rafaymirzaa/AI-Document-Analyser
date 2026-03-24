const ASK_ENDPOINT = '/ask'
const UPLOAD_ENDPOINT = '/upload'

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data?.error || data?.message || 'Request failed')
  }
  return data
}

export async function askQuestion(question) {
  const response = await fetch(ASK_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  })

  const data = await parseResponse(response)
  return { answer: data?.answer ?? data?.response ?? 'No response from server.' }
}

export async function uploadDocument(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(UPLOAD_ENDPOINT, {
    method: 'POST',
    body: formData,
  })

  return parseResponse(response)
}
