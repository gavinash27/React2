import { useState } from "react";

export default function Calculator() {
const [input, setInput] = useState("");

const handleClick = (value) => {
setInput(input + value);
};

const handleClear = () => {
setInput("");
};

const handleCalculate = () => {
try {
setInput(eval(input).toString());
} catch {
setInput("Error");
}
};

return (
<div style={{ textAlign: "center", marginTop: "50px" }}> <h2>Calculator</h2>
<input
type="text"
value={input}
readOnly
style={{ width: "700px", height: "70px", fontSize: "50px" }}
/> <div>
{["1","2","3","4","5","6","7","8","9","0","/","-","*",".","+","="].map((btn) => (
<button
key={btn}
onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
style={{ width: "45px", height: "45px", margin: "5px", fontSize: "18px" }}
>
{btn} </button>
))} </div>
<button
onClick={handleClear}
style={{
width: "200px",
height: "40px",
backgroundColor: "blue",
color: "black",
marginTop: "10px",
fontSize: "18px",
}}
>
Clear </button> </div>
);
}