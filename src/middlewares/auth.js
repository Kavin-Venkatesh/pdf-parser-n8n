export function loggingMiddleware(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
}

export function authMiddleware(req, res, next) {
  // Skip auth for health check
  if (req.path === '/api/health') {
    return next();
  }

  const email = req.headers['x-api-email'];
  const secret = req.headers['x-api-secret'];

  const VALID_EMAIL = process.env.API_EMAIL;
  const VALID_SECRET = process.env.API_SECRET;

  if (email !== VALID_EMAIL || secret !== VALID_SECRET) {
    return res.status(401).json({ 
      success: false, 
      error: "Unauthorized: Invalid email or secret" 
    });
  }

  next();
}