import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import dayjs from 'dayjs'
import LoadingSpinnerImage from '../assets/loading-spinner.gif'
import './ChatInput.css'

export function ChatInput({ chatMessages, setChatMessages }) {
        const [inputText, setInputText] = useState("");
        const isLoading = false;

        function saveInputText(event) {
          setInputText(event.target.value);
        }

        function handleKey(event) {
          if (event.key === "Enter") {
            sendMessage();
          } else if (event.key === "Escape") {
            setInputText("");
          }
        }

        function clearMessages() {
          setChatMessages([])
        }

        async function sendMessage() {
          if (isLoading || inputText === "") {
            return;
          }
          //setIsLoading(true)
          const newChatMessages = [
            ...chatMessages,
            {
              message: inputText,
              sender: "user",
              id: crypto.randomUUID(),
              time: dayjs().valueOf()
            },
          ];
          setChatMessages(newChatMessages);
          setInputText("");
          setChatMessages([
            ...newChatMessages,
            {
              message: (
                <img src={LoadingSpinnerImage} className="loading-spinner" />
              ),
              sender: "robot",
              id: crypto.randomUUID(),
              time: dayjs().valueOf()
            },
          ]);

          const response = await Chatbot.getResponseAsync(inputText);
          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: "robot",
              id: crypto.randomUUID(),
              time: dayjs().valueOf()
            },
          ]);
        }

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message to Chatbot"
              size="30"
              onChange={saveInputText}
              value={inputText}
              onKeyDown={handleKey}
              className="chat-input"
            />
            <button className="send-button" onClick={sendMessage}>
              Send
            </button>
            <button onClick={clearMessages} className="clear-button">Clear</button>
          </div>
        );
      }