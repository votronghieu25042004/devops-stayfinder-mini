const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// --- [YÊU CẦU 3] API Health Check & About ---
app.get('/health', (req, res) => res.json({ "status": "ok" }));

app.get('/about', (req, res) => {
    res.json({
        "hoTen": "Võ Trọng Hiếu",
        "mssv": "2251220108",
        "lop": "22CT3"
    });
});

// --- [YÊU CẦU 1 & 4] Database thực tế (Phòng cho thuê) ---
const RoomSchema = new mongoose.Schema({ name: String, price: Number });
const Room = mongoose.model('Room', RoomSchema);

app.get('/api/rooms', async (req, res) => {
    const rooms = await Room.find();
    res.json(rooms);
});

app.post('/api/rooms', async (req, res) => {
    const newRoom = new Room(req.body);
    await newRoom.save();
    res.json(newRoom);
});

mongoose.connect(process.env.DB_URL)
    .then(() => console.log('MongoDB StayFinder da ket noi!'))
    .catch(err => console.error(err));

app.listen(PORT, () => console.log(`${process.env.APP_NAME} dang chay tai port ${PORT}`));