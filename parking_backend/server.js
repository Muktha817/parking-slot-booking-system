const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");

const app = express();
app.use(express.json());
app.use(cors());

// --- Database Connection & Slot Init ---
mongoose.connect("mongodb://localhost:27017/parkingDB")
    .then(async () => {
        console.log("✅ MongoDB Connected");
        
        // Fix for Slot Numbers: Auto-create 1 to 20 if empty
        const count = await Slot.countDocuments();
        if (count === 0) {
            const initialSlots = Array.from({ length: 20 }, (_, i) => ({
                slotNumber: (i + 1).toString(),
                isBooked: false,
                vehicleNumber: "",
                startTime: null,
                endTime: null
            }));
            await Slot.insertMany(initialSlots);
            console.log("✅ Slots 1-20 Initialized");
        }
    })
    .catch(err => console.error(err));

// --- Schemas ---
const userSchema = new mongoose.Schema({
    name: String, email: { type: String, unique: true }, password: String
});
const User = mongoose.model("User", userSchema);

const slotSchema = new mongoose.Schema({
    slotNumber: String,
    isBooked: { type: Boolean, default: false },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    vehicleNumber: String,
    startTime: Date,
    endTime: Date
});
const Slot = mongoose.model("Slot", slotSchema);

// --- Routes ---
app.post("/signup", async (req, res) => {
    try { await new User(req.body).save(); res.status(201).json("User created"); }
    catch (err) { res.status(400).json("Error"); }
});

app.post("/login", async (req, res) => {
    const user = await User.findOne(req.body);
    if (user) res.json({ id: user._id, name: user.name });
    else res.status(401).json("Failed");
});

app.get("/slots", async (req, res) => {
    const slots = await Slot.find().sort({ slotNumber: 1 });
    res.json(slots);
});

// Get bookings for a specific user
app.get("/my-bookings/:userId", async (req, res) => {
    try {
        const userId = req.params.userId;
        // Find all slots where 'bookedBy' matches the logged-in user's ID
        const bookings = await Slot.find({ bookedBy: userId });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: "Error fetching your bookings" });
    }
});

// --- Automated Cleanup ---
cron.schedule("* * * * *", async () => {
    await Slot.updateMany(
        { isBooked: true, endTime: { $lte: new Date() } },
        { isBooked: false, bookedBy: null, vehicleNumber: "", startTime: null, endTime: null }
    );
});

app.listen(5000, () => console.log("Server on 5000"));