import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API Bengkel Sepeda Jalan");
});

app.listen(5000, () => {
    console.log("Server running di http://localhost:5000");
});
