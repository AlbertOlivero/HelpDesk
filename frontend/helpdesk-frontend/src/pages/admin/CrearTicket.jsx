import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTicketAlt } from "react-icons/fa";

import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

function CrearTicket(){

const navigate=useNavigate();

const [ticket,setTicket]=
useState({

titulo:"",
descripcion:"",
prioridad:"Media"

});

const cambiarValor=(e)=>{

setTicket({

...ticket,

[e.target.name]:
e.target.value

});

};

const guardarTicket=
async(e)=>{

e.preventDefault();

try{

await API.post(
"/tickets",
ticket
);

alert(
"Ticket creado correctamente"
);

navigate(
"/tickets"
);

}
catch{

alert(
"Error creando ticket"
);

}

};

return(

<div className="d-flex">

<Sidebar/>

<div className="container p-4">

<div
className="
d-flex
justify-content-between
align-items-center
mb-4"
>

<Link
to="/tickets"
className="
btn
btn-outline-primary
d-flex
align-items-center
gap-2"
style={{

borderRadius:"12px"

}}
>

<FaArrowLeft/>

Ver Tickets

</Link>

</div>


<div
className="
row
justify-content-center"
>

<div
className="
col-lg-8"
>

<div
className="
card
shadow-lg
border-0
p-4"
style={{

borderRadius:
"25px"

}}
>

<div
className="
text-center
mb-4"
>

<div
style={{

fontSize:"45px",
marginBottom:"10px"

}}
>

<FaTicketAlt/>

</div>

<h2
style={{

fontWeight:"bold"

}}
>

Crear Ticket

</h2>

<p
className="
text-secondary"
>

Completa los datos para registrar un nuevo ticket

</p>

</div>

<form
onSubmit={
guardarTicket
}
>

<div
className="
mb-4"
>

<label
className="
form-label
fw-bold"
>

Título

</label>

<input
type="text"
name="titulo"
className="
form-control"
placeholder="Ej: Problema con impresora"
value={
ticket.titulo
}
onChange={
cambiarValor
}
required
/>

</div>


<div
className="
mb-4"
>

<label
className="
form-label
fw-bold"
>

Descripción

</label>

<textarea
name="descripcion"
className="
form-control"
rows="5"
placeholder="Describe el problema..."
value={
ticket.descripcion
}
onChange={
cambiarValor
}
required
/>

</div>


<div
className="
mb-4"
>

<label
className="
form-label
fw-bold"
>

Prioridad

</label>

<select
name="prioridad"
className="
form-select"
value={
ticket.prioridad
}
onChange={
cambiarValor
}
>

<option>

Baja

</option>

<option>

Media

</option>

<option>

Alta

</option>

</select>

</div>

<div
className="
d-grid"
>

<button
className="
btn
btn-primary
py-3"
style={{

fontSize:"18px",
fontWeight:"bold",
borderRadius:"15px"

}}
>

Crear Ticket

</button>

</div>

</form>

</div>

</div>

</div>

</div>

</div>

);

}

export default CrearTicket;