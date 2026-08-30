import { AppContext } from "../App"
import { useContext } from "react"


export const Home = () =>{
    const {userName} = useContext(AppContext);
    return <h1> Home Page and The User is {userName}</h1>
}