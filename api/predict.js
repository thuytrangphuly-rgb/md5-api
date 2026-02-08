export default function handler(req, res) {
  const { md5, key } = req.query;

  // Key đơn giản (sẽ nâng cấp sau)
  const VALID_KEY = "hung-v4-key";

  if (!key || key !== VALID_KEY) {
    return res.status(401).json({
      status: "error",
      message: "Invalid API key"
    });
  }

  if (!md5) {
    return res.status(400).json({
      status: "error",
      message: "Missing md5 input"
    });
  }

  // Dự đoán demo (v4 basic)
  const lastChar = md5.slice(-1);
  const prediction = parseInt(lastChar, 16) % 2 === 0 ? "TÀI" : "XỈU";

  res.json({
    status: "ok",
    md5,
    prediction,
    version: "v4"
  });
}
