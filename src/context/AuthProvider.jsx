import { createContext, useEffect } from "react"
import { useState } from "react"
import { getLocalStorage, setLocalStorage } from "../utils/localstorage"

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState(null)

  // const data = getLocalStorage()
  // console.log(data.emdata)
  // console.log(data.addata)

  useEffect(() => {
    setLocalStorage()
    const {emdata} = getLocalStorage()
    setUserData(emdata)
  },[])

  
  
  
  return (
    <div>
      <AuthContext.Provider value={[userData, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
