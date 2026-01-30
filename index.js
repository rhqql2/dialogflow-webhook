const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const jadwal = {
  senin: {
    "07.30": "Bahasa bali",
    "08.15": "MTK"
  },
  selasa: {
    "07.30": "Matematika",
    "08.15": "IPA"
  },
  rabu: {
    "07.30": "Bahasa Indonesia",
    "08.15": "KKA"
  },
  kamis: {
    "07.30": "KKA",
    "08.15": "PPKN"
  },
  jumat: {
    "07.30": "INFORMATIKA",
    "08.15": "PPKN"
  }
};

app.post("/webhook", (req, res) => {
  const intent = req.body.queryResult.intent.displayName;
  const params = req.body.queryResult.parameters;

  if (intent === "Jadwal_Pelajaran") {
    const hari = params.hari;
    const waktu = params.waktu;

    if (!waktu) {
      let text = `Jadwal hari ${hari}:\n`;
      const data = jadwal[hari];
      for (let jam in data) {
        text += `${jam} ${data[jam]}\n`;
      }
      return res.json({ fulfillmentText: text });
    }

    const mapel = jadwal[hari]?.[waktu];
    return res.json({
      fulfillmentText: mapel
        ? `Hari ${hari} pukul ${waktu} adalah pelajaran ${mapel}`
        : `Jadwal tidak ditemukan`
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Webhook aktif"));
