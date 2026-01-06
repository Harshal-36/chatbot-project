import { useState,useEffect} from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from "./components/ChatMessages"
import { Chatbot } from 'supersimpledev' 

import './App.css'


function App(){
    
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [{
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1',
    time: 1736127288920
  }, {
    message: 'Hello! How can I help you?',
    sender: 'robot',
    id: 'id2',
    time: 1736127291230
  }, {
    message: 'can you get me todays date?',
    sender: 'user',
    id: 'id3',
    time: 1736127385356
  }, {
    message: 'Today is September 27',
    sender: 'robot',
    id: 'id4',
    time: 1736127385500
  }]);

      
        // const [chatMessages,setChatMessages] = array
        // const chatMessages = array[0]
        // const setChatMessages = array[1]

        useEffect(()=>{
            Chatbot.addResponses({
              "hii" : "Hii, Welcome",
              "how are you" : "I am fine, Thanks for asking",
              "teri maki chut" : "ma ka Bhosda AAG (big b ki awaz main)",
              "gopal" : "gopal ki gand main danda dein",
              "Jaadu" : "Jaadu se bada to mera land hain",
              "sarvesh" : "pehle even, odd ka logic sikh le bhadwe",
              "vaibhav sir" : "vaibhya teri maki"
            })
        },[])

        useEffect(()=>{
          localStorage.setItem("messages", JSON.stringify(chatMessages))
        },[chatMessages])

         
        
        return(
        <div className = "app-container">

          {chatMessages.length === 0 && 
              <p className="welcome-message">
                 Welcome to the chatbot project! Send a message using the textbox below.
              </p>
          }
           
           <ChatMessages 
           chatMessages = {chatMessages}
           />
           <ChatInput
           chatMessages = {chatMessages}
           setChatMessages = {setChatMessages}
           />
          
        </div> 
      )
      }

export default App
