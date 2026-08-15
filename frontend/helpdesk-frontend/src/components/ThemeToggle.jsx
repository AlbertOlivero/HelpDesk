import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle(){

const [darkMode,setDarkMode]=
useState(

JSON.parse(
localStorage.getItem(
"darkMode"
)
) || false

);

useEffect(()=>{

document.documentElement.setAttribute(

"data-bs-theme",

darkMode
?
"dark"
:
"light"

);

localStorage.setItem(

"darkMode",

JSON.stringify(
darkMode)

);

},[darkMode]);

return(

<div
className="d-flex justify-content-center mt-4"
>

<button

onClick={()=>

setDarkMode(
!darkMode
)

}

className="btn"

style={{

width:"100%",

borderRadius:"15px",

padding:"12px",

background:
darkMode
?
"linear-gradient(135deg,#334155,#1e293b)"
:
"linear-gradient(135deg,#2563eb,#3b82f6)",

border:"none",

color:"white",

fontWeight:"600",

display:"flex",

alignItems:"center",

justifyContent:"center",

gap:"10px",

transition:"all .3s"

}}

>

{

darkMode

?

<>

<FaSun/>

Modo Claro

</>

:

<>

<FaMoon/>

Modo Oscuro

</>

}

</button>

</div>

);

}

export default ThemeToggle;