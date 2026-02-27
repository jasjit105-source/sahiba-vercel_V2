const API_BASE = "https://aggrievedly-spryest-hattie.ngrok-free.dev";
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();
  try {
    const token = process.env.SAHIBA_API_TOKEN || "Sahiba_CZSfEghwaD4s";
    const response = await fetch(API_BASE + "/V1/query", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token, "ngrok-skip-browser-warning": "true" },
      body: JSON.stringify(req.body)
    });
    const data = await response.text();
    res.setHeader("Content-Type", "application/json");
    return res.status(response.status).send(data);
  } catch (e) { return res.status(500).json({ status: "error", message: e.message }); }
}
