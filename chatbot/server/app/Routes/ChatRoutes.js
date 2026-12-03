const express = require('express');
const { ChatController } = require('../Controller/ChatController');


const ChatRoutes = express.Router();

ChatRoutes.post('/chat',ChatController.ChatCreate);



module.exports = {ChatRoutes};