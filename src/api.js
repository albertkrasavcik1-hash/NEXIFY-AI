const API_URL = '';

export async function sendToAI(message) {
  if (!API_URL) {
    throw new Error('ИИ-сервер пока не подключён');
  }

  const response = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message })
  });

  if (!response.ok) {
    throw new Error('Ошибка подключения к ИИ');
  }

  return await response.json();
}