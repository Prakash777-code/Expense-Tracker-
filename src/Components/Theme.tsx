import { useState } from "react";


function ToggleTheme(){

    const [isWhite, setIsWhite] = useState(true)

    function toggle(){

        setIsWhite(prev => !prev)
    }

    return(
        <div style={{backgroundColor:isWhite ? "black" : "white", height:"100vh"}}>
            <button onClick={toggle}>{isWhite ? "Switch to light" : "Switch to dark"}</button>
        </div>
    )
}

export default ToggleTheme