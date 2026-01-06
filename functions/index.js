const functions = require("firebase-functions");
const cors = require("cors")({ origin: true });

// ===== Funkcja „mock” =====
exports.getRoute = functions.https.onRequest((req, res) => {
  cors(req, res, () => {
    try {
      // ===== Sztuczne dane =====
      const driverRoute = [
        { lat: 52.1002, lng: 19.9207 },
        { lat: 52.1015, lng: 19.9350 },
        { lat: 52.1038, lng: 19.9718 }
      ];

      const passengerRoute = [
        { lat: 52.1030, lng: 19.9230 },
        { lat: 52.1020, lng: 19.9400 },
        { lat: 52.1024, lng: 19.9614 }
      ];

      const sharedRoute = [
        { lat: 52.1025, lng: 19.9400 },
        { lat: 52.1030, lng: 19.9500 }
      ];

      const variants = {
        A: { commonRoute: sharedRoute },
        B: { commonRoute: sharedRoute }
      };

      res.json({ driverRoute, passengerRoute, sharedRoute, variants });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
});
