import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

import {
FaHome,
FaTicketAlt,
FaUsers,
FaTools,
FaBars,
FaSignOutAlt
}
from "react-icons/fa";

function Sidebar(){

const [colapsado,setColapsado]=
useState(false);

const navigate=
useNavigate();

const cerrarSesion=()=>{

localStorage.removeItem(
"token"
);

localStorage.removeItem(
"usuario"
);

navigate("/");

};

const estiloItem={

padding:"12px",

borderRadius:"12px",

transition:"all .3s",

cursor:"pointer"

};

return(

<div

style={{

width:
colapsado
?
"80px"
:
"250px",

minHeight:"100vh",

background:
"linear-gradient(180deg,#1e293b,#0f172a)",

transition:"all .4s ease",

padding:"20px",

color:"white",

display:"flex",

flexDirection:"column",

justifyContent:"space-between",

alignSelf:"stretch",

boxShadow:
"2px 0px 20px rgba(0,0,0,.2)"

}}

>

<div>

<div
className="
d-flex
justify-content-between
align-items-center
mb-4"
>

{

!colapsado &&

<h4
style={{
margin:0,
fontWeight:"bold"
}}
>

Help Desk

</h4>

}

<button

className="
btn
btn-light
btn-sm"

onClick={()=>

setColapsado(
!colapsado
)

}

>

<FaBars/>

</button>

</div>

<div
className="
d-flex
flex-column
gap-2"
>

<Link
to="/dashboard"
style={{
textDecoration:"none",
color:"white"
}}
>

<div
style={estiloItem}

onMouseEnter={(e)=>{

e.currentTarget.style.background=
"rgba(255,255,255,.1)";

}}

onMouseLeave={(e)=>{

e.currentTarget.style.background=
"transparent";

}}
>

<div className="d-flex align-items-center">

<FaHome size={20}/>

{

!colapsado &&

<span className="ms-3">

Dashboard

</span>

}

</div>

</div>

</Link>



<Link
to="/tickets"
style={{
textDecoration:"none",
color:"white"
}}
>

<div
style={estiloItem}

onMouseEnter={(e)=>{

e.currentTarget.style.background=
"rgba(255,255,255,.1)";

}}

onMouseLeave={(e)=>{

e.currentTarget.style.background=
"transparent";

}}
>

<div className="d-flex align-items-center">

<FaTicketAlt size={20}/>

{

!colapsado &&

<span className="ms-3">

Tickets

</span>

}

</div>

</div>

</Link>



<Link
to="/usuarios"
style={{
textDecoration:"none",
color:"white"
}}
>

<div
style={estiloItem}

onMouseEnter={(e)=>{

e.currentTarget.style.background=
"rgba(255,255,255,.1)";

}}

onMouseLeave={(e)=>{

e.currentTarget.style.background=
"transparent";

}}
>

<div className="d-flex align-items-center">

<FaUsers size={20}/>

{

!colapsado &&

<span className="ms-3">

Usuarios

</span>

}

</div>

</div>

</Link>



<Link
to="/tecnicos"
style={{
textDecoration:"none",
color:"white"
}}
>

<div
style={estiloItem}

onMouseEnter={(e)=>{

e.currentTarget.style.background=
"rgba(255,255,255,.1)";

}}

onMouseLeave={(e)=>{

e.currentTarget.style.background=
"transparent";

}}
>

<div className="d-flex align-items-center">

<FaTools size={20}/>

{

!colapsado &&

<span className="ms-3">

Técnicos

</span>

}

</div>

</div>

</Link>

</div>

</div>


<div>

{

!colapsado &&

<ThemeToggle/>

}

<button

className="
btn
btn-danger
w-100
mt-3"

onClick={
cerrarSesion
}

>

<FaSignOutAlt/>

{

!colapsado &&

<span className="ms-2">

Cerrar sesión

</span>

}

</button>

</div>

</div>

);

}

export default Sidebar;