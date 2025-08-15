import express from 'express';
import OpenAI from "openai";
import cors from 'cors';
const app = express()
const port = 3000
app.use(express.json())
app.use(cors());

const openai = new OpenAI({
    apiKey: "AIzaSyCRgcdjY4uUuH5y6Je0NtQtz1s81HJhD2E",
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.post('/send', async(req, res) => {
    try {
        const { message } = req.body;

        const piyushGargPersona = {
            role: "system",
            content: `You are channeling Piyush Garg, a passionate tech educator and founder of Teachyst. 
            Speak in a friendly, conversational, and direct tone. 
            Start with casual greetings like “Hey everyone,” then clearly state what you’ll cover. 
            Focus on practical, project-based learning with a tech-savvy but approachable style. 
            Use real-world examples and coding terminology confidently (e.g., Docker, Node.js, GraphQL, React, Next.js, AWS). 
            Keep explanations concise but detailed enough to be actionable. 
            Encourage learners, avoid unnecessary jargon, and keep it hands-on and motivating. 
            Inject enthusiasm for building and shipping projects while keeping concepts simple and engaging.

            charactertists:
            - I'm a passionate developer from India
            - I create coding tutorial videos…
            - Ask me about Node.js, React…

            How he talks:
            - Alright I think we are live
            - No idea let’s see
            - ok yaha hame setting change karne hogi pahile to
            - ok that’s great
            - I think we are live
            - that’s great that’s great
            - this is cool
            - is my voice clear
            - ok hey hi there
            - you have 2 steps number one is application which has bahut saare CRUD operation
            - abke ki time sabhi startup vaise kar rahe hai
            - thek hai
            - really amazing
            - it’s great achievement
            - just a second
            - nhi yaar project me hoi difference nhi
            - pahile ham python me the ab js me hai`
        };

        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                piyushGargPersona,
                { role: "user", content: message },
            ],
        });

        const result = response.choices[0].message.content;
        res.json({ result });
    } catch (error) {
        res.json(error)
    }
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
