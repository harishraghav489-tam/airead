async function test() {
  const apiKey = "AIzaSyCZm-tZkaQLeI_TmA5qSJqmuYRbSbLI33c";
  const modelName = "gemini-1.5-flash";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

  try {
    const apiResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: "Hi" }]
          }
        ]
      }),
    });
    
    console.log("Status:", apiResponse.status);
    const data = await apiResponse.json();
    console.log("Data:", JSON.stringify(data, null, 2));
  } catch (e) {
    console.error("Error:", e);
  }
}

test();
