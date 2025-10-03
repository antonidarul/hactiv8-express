// import
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

import "dotenv/config"
import multer from "multer";

// project

const app = express();
const ai = new GoogleGenAI({});

// inisialisasi middleware

app.use(cors());
// app.use(multer());
app.use(express.json());

// end point

app.post("/chat", async (req, res) => {
  const { body } = req;
  const { prompt } = body;

  // guard clause
  if (!prompt || typeof prompt !== "string") {
    res.status(400).json({
      message: "prompt harus diisi ddan berupa sring",
      data: null,
      success: false,
    });
    return;
  }

  // wagyu a5

  try {
    const aiResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    });
    res.status(200).json({
      success: true,
      data: aiResponse.text,
      message: "Berhasil ditanggapi oleh Google Gemini Flash",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      data: null,
      message: e.message || "Ada masalah diserver gan!!",
    });
  }
});


// entry point
app.listen(3000, ()=>{
    console.log("i love you 3000");
});




// pertanyaan . mas itu yang kemaren pake hoppscotch nya itu cara nya pakai gimana mas ak liat di recordingannya wah sat set sat set aku tonton ulang" hampir 2 jam tetep gpaham cara pakainya . misal final project sesion 4 submision nya di hari sabtu bisa kah? ngaruh ga dapat sertifnya? 