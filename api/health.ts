import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  const expectedToken = process.env.ADMIN_HEALTH_TOKEN;
  const authHeader = request.headers.authorization;
  const token = authHeader?.split('Bearer ')[1];

  if (token && token === expectedToken) {
    response.status(200).json({
      status: 'ok',
      message: 'Service is healthy and secrets are accessible.',
    });
  } else {
    response.status(401).json({
      status: 'error',
      message: 'Unauthorized. Invalid or missing token.',
    });
  }
}
