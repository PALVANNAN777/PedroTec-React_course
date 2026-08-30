import { ChangeProfile } from "../components/ChangeProfile"
import { AppContext } from "../App"
import { useContext } from "react"


export const Profile = () => {
    const {userName} = useContext(AppContext);
    const {setUserName} = useContext(AppContext);
    return <h1>Profile Page of {userName} <ChangeProfile setUserName={setUserName} /></h1>
}