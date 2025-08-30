import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'POST') {
    // TODO: Validate and create validation
    res.status(201).json({ message: 'Validation created (mock)' });
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
