import express from "express";
import cors from "cors";
import twilio from "twilio";

const app = express();
app.use(cors());
app.use(express.json());

// 👉 Thay bằng tài khoản Twilio của bạn
const client = twilio("TWILIO_SID", "TWILIO_AUTH_TOKEN");

app.post("/send-sms", async (req, res) => {
  const { message } = req.body;

  try {
    await client.messages.create({
      body: message,
      from: "TWILIO_PHONE_NUMBER",
      to: "+84336115966", // số bạn
    });

    res.send("Gửi thành công");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi");
  }
});

app.listen(5000, () => {
  console.log("SMS server chạy ở port 5000");
});