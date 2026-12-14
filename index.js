const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Data simulasi berdasarkan NIK
const mockDatabase = {
  "3171234567890001": {
    nik: "3171234567890001",
    nama: "Budi Santoso",
    kyc_status: "MATCH",
    slik_status: "KOL 1",
    slik_summary: "1 Fasilitas Aktif - Lancar",
    blacklist_status: "CLEAR"
  },
  "3171234567899999": {
    nik: "3171234567899999",
    nama: "Andi Wijaya",
    kyc_status: "MATCH",
    slik_status: "KOL 5",
    slik_summary: "Macet - Kredit Modal Kerja",
    blacklist_status: "Blacklist"
  }
};

// Endpoint cek server aktif
app.get('/', (req, res) => {
  res.send('API Cek NIK Allo Business LOS Aktif!');
});

// Endpoint utama POST untuk cek NIK
app.post('/api/check-nik', (req, res) => {
  const { nik } = req.body;

  if (!nik || String(nik).length !== 16) {
    return res.status(400).json({
      status: "ERROR",
      message: "NIK harus terdiri dari 16 digit"
    });
  }

  const result = mockDatabase[nik] || {
    nik: String(nik),
    nama: "Nasabah Terdaftar",
    kyc_status: "MATCH",
    slik_status: "KOL 1",
    slik_summary: "Tidak ada tunggakan",
    blacklist_status: "CLEAR"
  };

  return res.status(200).json(result);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});