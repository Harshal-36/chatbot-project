import RobotProfileImage from "../assets/robot.png"
import UserProfileImage from "../assets/user.png"
import dayjs from "dayjs"


export function ChatMessage({message,sender}){
        const time = dayjs()
        return(
          <div className = {sender==="user"?"chat-message-user":"chat-message-robot"}>
            {sender === "robot" && ( 
              <img src={RobotProfileImage} className="chat-message-profile" />
            )}
            <div className="chat-message-text">
              {message}
               <div className="message-time">
                {time.format("h:mma")}
               </div>
            </div>
            {sender === "user"  &&  (
              <img src={UserProfileImage} className="chat-message-profile" />
            ) }

          </div>
        )
      }