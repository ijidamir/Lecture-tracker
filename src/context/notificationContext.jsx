import { createContext,useContext,useState } from "react";
import { announcement } from "../data/announcement";


const NotificationContext = createContext();

export const NotificationProvider = ({children})=> {

    const [readIds,setReadIds]=useState(new Set());
    const unreadCount = announcement.filter ( (data,id)=> !readIds.has(id)).length;
    
    const handleClick = (id) => {
        setReadIds(prev => new Set([...prev,id]));
    };

    const markAllRead = () => {
        setReadIds(new Set(announcement.map( (data,id)=> (data.id,id))))
    };

    const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };




    return(
        <NotificationContext.Provider value={{readIds,handleClick,markAllRead,unreadCount,user,login,logout}} >
            {children}
        </NotificationContext.Provider>
    )


}

export const useNotification = ()=> useContext(NotificationContext)