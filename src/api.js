
const API_URL = 'https://velora-ai-server.albertkrasavcik1.workers.dev';

export async function sendToAI(message, image = null) {
  const body = { message };

  if (image) {
    body.image = image.base64;
    body.mimeType = image.mimeType || 'image/jpeg';
  }

  const response = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Ошибка подключения к Gemini');
  }

  return result;
}
