import "./Home.css"
import { Link } from "react-router";
import floral from "../assets/floral.svg";
function Home(){
    return(
        <main id="homepageMain">
            <h1>Welcome to #Markdown Pad</h1>
            <img src={floral} alt="Floral Intro Image" id="homeImage"/>
            <h2>Write down anything. We Keep things simple here. The server storage is your limit...</h2>
            <Link to="/login" id="getStartedButton">Get Started</Link>
        </main>
    )
}
export default Home