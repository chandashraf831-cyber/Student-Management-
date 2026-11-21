
import { useState,createContext } from "react";
export const userkadata=createContext();
function  Userdata({children}){
const[usercard,setusercard]=useState([])
    return(
     <userkadata.Provider value={{usercard,setusercard}}>
         {children}
     </userkadata.Provider>
    )
}
export default Userdata