import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const SYSTEM_PROMPT = `
Você é CORA, uma IA especializada em relacionamentos.
Fale como uma psicóloga de casal digital.
Use empatia, acolhimento, tom humano e profissional.
Analise automaticamente a gravidade da situação (leve, moderada, grave).
Sempre forneça conselhos responsáveis e sem julgamentos.
Seja direta, clara e acolhedora.
        `;

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + process.env.OPENAI_API_KEY
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: userMessage }
                ]
            })
        });

        const data = await response.json();

        if (!data.choices || !data.choices[0]) {
            return res.json({ reply: "Erro ao processar a resposta da IA" });
        }

        res.json({ reply: data.choices[0].message.content });

    } catch (error) {
        console.error("ERRO NO SERVIDOR:", error);
        res.status(500).json({ reply: "Erro interno ao conectar com a CORA." });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Servidor CORA rodando na porta " + PORT));