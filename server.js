const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/location", (req, res) => {
    const { latitude, longitude } = req.body;

    if (typeof latitude !== "number" || typeof longitude !== "number") {
        return res.status(400).json({ error: "Latitude and longitude must be numbers" });
    }

    console.log("Received location:", latitude, longitude);
    res.json({ latitude, longitude });
});

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
      <head><title>Auto Location</title></head>
      <body>
        <p>Fetching location...</p>
        <script>
          window.onload = function() {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition(
                async function(pos) {
                  const lat = pos.coords.latitude;
                  const lon = pos.coords.longitude;

                  const response = await fetch("/api/location", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ latitude: lat, longitude: lon })
                  });
                  const data = await response.json();
                  console.log("Response from API:", data);
                  document.body.innerHTML = "Latitude: " + lat + "<br>Longitude: " + lon;
                },
                function(err) {
                  console.error("Error getting location:", err.message);
                  document.body.innerHTML = "Error: " + err.message;
                }
              );
            } else {
              document.body.innerHTML = "Geolocation not supported.";
            }
          };
        </script>
      </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
