export async function predictCrop(data) {
  const response = await fetch('/predict', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Prediction failed. Check input or backend.');
  }

  return response.json();
}
