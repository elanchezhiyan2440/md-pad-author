import "./Header.css"
import profile from "../assets/profile.svg"
function Header(){
    return(
        <header>
            <a href="#">
            <h1 id="mainLogo">MARKDOWN PAD</h1>
            </a>
            <img id="profileImage" src={profile} alt="user profile" />
        </header>
    )
}

export default Header;