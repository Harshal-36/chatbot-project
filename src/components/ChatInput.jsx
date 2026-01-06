import { useState,  } from 'react'
import { Chatbot } from "supersimpledev"



export function ChatInput({chatMessages,setChatMessages}){
          const [inputText,setInputText] = useState("")

          function saveInputText(event){
              setInputText(event.target.value)
          }

          function sendMessage(){
            const newChatMessages = [
              ...chatMessages,
              {
                message : inputText,
                sender  : "user",
                id : crypto.randomUUID()
              }
            ]
            setChatMessages(newChatMessages)
            const response = Chatbot.getResponse(inputText)
            setChatMessages([
              ...newChatMessages,
              {
                message : response,
                sender : "robot",
                id : crypto.randomUUID()
              }
            ])
            
            setInputText("")
          }

          function clearMessages(){
            setChatMessages([]);

            // Here, you could also run:
            // localStorage.setItem('messages', JSON.stringify([]));

            // However, because chatMessages is being updated, the
            // useEffect in the App component will run, and it will
            // automatically update messages in localStorage to be [].
          }

          return(
            <div className = "chat-input-container">
              <input 
                onChange = {saveInputText} 
                placeholder="Send message to Chatbot" size="30" 
                value = {inputText}
                className = "chat-input"
              />
              <button
                onClick = {sendMessage}
                className = "send-button"
              >Send</button>
              <button
        onClick={clearMessages}
        className="clear-button"
      >Clear</button>  
            </div>
          )
      }

      