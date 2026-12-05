import { useState } from "react";
import "./app.css";
//when a React component runs, it forgets everything 
// once it finishes displaying on the screen. 
// useState gives your component a memory box to hold onto information—like a score, a user's typed text, 
// or whether a menu is open—and automatically updates the screen whenever that information changes

function App(){
    const[password, setPassword] = useState("");
    const[length, setLength] = useState(12);
    const[uppercase, setUppercase] = useState(true);
    const[lowercase,setLowercase] = useState(true);
    const[numbers, setNumbers] = useState(true);
    const[symbols,setSymbols] = useState(true);


    function generatePassword(){
        let characters = ""
        if(uppercase){
             characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }
        if(lowercase){
            characters += "abcdefghijklmnopqrstuvwxyz";
        }
        if(numbers){
             characters += "0123456789";
            
        }
        if(symbols){
              characters += "!@#$%^&*()_+";
        }
        if(characters === ""){
            alert("Please select at least one options")
            return;
        }
        let newPassword = "";
        for(let i =0; i< length; i++){
            let randomIndex = Math.floor(Math.random() * characters.length)
            newPassword += characters[randomIndex]
        }
        setPassword(newPassword);
    }
function copyPassword(){
    if(password === ""){
        alert("Please generate a password first")
        return;
    }
    navigator.clipboard.writeText(password);
    alert("Password copied to clipboard")
}
 return(
    <div className="container">
        <div className="password-card">
            <h1>Password Generator</h1>
            <p>Generate your password with us</p>

        </div>
        <div className="password-box">
            <input type="text" value={password} placeholder="Your password" readOnly />
             <button onclick={copyPassword}>Copy</button>
        </div>
        <div className="length-section">
            <label>Password Length: {length}</label>
            <input type="range" min="5" max="100" value={length} onChange={(e) => setLength(parseInt(e.target.value))} />
        </div>
        <div className="options-section">
            <label>
                <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
                Include Uppercase Letters
            </label>
            <label>
                <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} />
                Include Lowercase Letters
            </label>
            <label>
                <input type="checkbox" checked={numbers} onChange={(e) => setNumbers(e.target.checked)} />
                Include Numbers
            </label>
            <label>
                <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} />
                Include Symbols
            </label>
        </div>
        <button className="generate-button" onClick={generatePassword}>Generate Password</button>   
    </div>
    
 )

}
export default App;