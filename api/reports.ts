import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    // TODO: Fetch and return reports
    res.status(200).json({ message: 'Reports list (mock)' });
  } else if (req.method === 'POST') {
    // TODO: Validate and create report
    res.status(201).json({ message: 'Report created (mock)' });
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
