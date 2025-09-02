import { PRODUCT_CATALOG } from '../data/catalog';

const OPENAI_API_KEY = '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';

export async function getAIRecommendation(userQuery) {
  const prompt = `
You are an expert product advisor AI.

Here is the product catalog:
${PRODUCT_CATALOG.map(p => `- ${p.name} by ${p.brand} (${p.category}): ${p.description}, Price: ₹${p.price}`).join('\n')}

User query: "${userQuery}"

Recommend the top 3 matching products as a JSON array with keys: id, name, description, price, brand, category.
If no exact matches, reply with a helpful message.
`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 600,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status, response.statusText);
      return [{ id: 'error', name: 'Error', description: 'Failed to get recommendations.', price: '', brand: '', category: '' }];
    }

    const data = await response.json();
    const textResponse = data.choices[0].message.content;

    try {
      const parsed = JSON.parse(textResponse);
      if (Array.isArray(parsed)) {
        return parsed;
      } else {
        return [{ id: 'text', name: 'Response', description: textResponse, price: '', brand: '', category: '' }];
      }
    } catch {
      return [{ id: 'text', name: 'Response', description: textResponse, price: '', brand: '', category: '' }];
    }

  } catch (error) {
    console.error('Fetch error:', error);
    return [{ id: 'error', name: 'Error', description: 'Network error occurred.', price: '', brand: '', category: '' }];
  }
}
