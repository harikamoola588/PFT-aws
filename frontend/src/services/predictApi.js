// src/services/predictApi.js
export async function predictCategory(description) {
  const token = localStorage.getItem("token");

  const response = await fetch("/api/predict_category", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // ✅ important
    },
    body: JSON.stringify({ description }),
  });

  const text = await response.text();
  let data = {};
  try {
    data = JSON.parse(text);
  } catch {
    console.error("❌ Non-JSON response:", text);
  }

  if (!response.ok) {
    console.error("❌ Prediction API failed:", data || text);
    throw new Error(data.error || "Prediction API failed");
  }

  console.log("✅ Prediction response:", data);
  return data;
}
