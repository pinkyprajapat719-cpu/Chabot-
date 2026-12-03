const { ChatModel } = require("../Model/Chat");

const { Groq } = require("groq-sdk");



const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
})



const ChatController = {

    ChatCreate: async (req, res) => {
        try {

            let { question } = req.body;
            if (!question || !question.trim()) {
                return res.status(400).json({
                    message: "question is not get"
                })
            }

            let chat = await ChatModel.findOne().sort({
                createdAt: -1
            });

            if (!chat) {
                chat = new ChatModel({
                    message: []
                });
            }

            let response = await client.chat.completions.create({

                model: "openai/gpt-oss-120b",

                messages: [
                    {
                        role: "assistant",
                        content: "you are a helpful AI chatbot."
                    },
                       
                       
                    ...(chat.message || []).map(item =>({
                        role: item.role,
                        content: item.message

                    })),

                    {
                        role: "user",
                        content: question
                    }
                ]
            });

            let answer = response.choices[0].message.content;

            chat.message.push(
                {
                    role: "user",
                    message: question
                },

            );

            await chat.save();

            res.status(201).json({
                status: true,
                message: "new chat start",
                content: answer
            })
        }
        catch (error) {
            res.status(500).json({
                status: false,
                message: "Internal Error",
                error: error.message



            });
            console.log(error);

        }
    }

}

module.exports = { ChatController };