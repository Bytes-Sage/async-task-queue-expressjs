export function responseTimer(req, res, next) {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[TIMER] ${req.path} - ${duration}ms`);
  });

  next();
}
