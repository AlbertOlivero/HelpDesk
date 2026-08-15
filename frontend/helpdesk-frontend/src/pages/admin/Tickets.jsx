import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

function Tickets(){

const [tickets,setTickets]=
useState([]);

const [busqueda,setBusqueda]=
useState("");

const [estadoFiltro,setEstadoFiltro]=
useState("");

const [paginaActual,setPaginaActual]=
useState(1);

const [ordenarPor,setOrdenarPor]=
useState("id");

const ticketsPorPagina=5;

const usuario=
JSON.parse(
localStorage.getItem(
"usuario"
)
);

const obtenerTickets=
async()=>{

try{

const response=
await API.get(
"/tickets"
);

setTickets(
response.data
);

}
catch{

alert(
"Error cargando tickets"
);

}

};

useEffect(()=>{

obtenerTickets();

},[]);

const cambiarEstado=
async(id,estado)=>{

try{

await API.put(

`/tickets/estado/${id}`,

JSON.stringify(
estado
),

{

headers:{

"Content-Type":
"application/json"

}

}

);

obtenerTickets();

}

catch{

alert(
"Error cambiando estado"
);

}

};

const eliminarTicket=
async(id)=>{

const confirmar=
window.confirm(
"¿Eliminar ticket?"
);

if(!confirmar)
return;

try{

await API.delete(
`/tickets/${id}`
);

obtenerTickets();

}
catch{

alert(
"Error eliminando"
);

}

};

let ticketsFiltrados=
tickets.filter(ticket=>{

const coincideBusqueda=

ticket.titulo
.toLowerCase()
.includes(
busqueda
.toLowerCase()
);

const coincideEstado=

estadoFiltro===""

||

ticket.estado===
estadoFiltro;

return(

coincideBusqueda
&&
coincideEstado

);

});

ticketsFiltrados.sort(
(a,b)=>{

if(
ordenarPor==="titulo"
){

return a.titulo.localeCompare(
b.titulo
);

}

return a.id-b.id;

}
);

const ultimo=
paginaActual*
ticketsPorPagina;

const primero=
ultimo-
ticketsPorPagina;

const ticketsPagina=
ticketsFiltrados.slice(
primero,
ultimo
);

const totalPaginas=
Math.ceil(
ticketsFiltrados.length/
ticketsPorPagina
);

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

<h2>

Tickets

</h2>

<Link
to="/crear-ticket"
className="
btn
btn-primary
d-flex
align-items-center
gap-2"
style={{

padding:"12px 20px",

borderRadius:
"15px",

boxShadow:
"0 5px 15px rgba(37,99,235,.3)"

}}
>

<FaPlus/>

Crear Ticket

</Link>

</div>


<div className="row mb-4">

<div className="col-md-4">

<input
type="text"
className="form-control"
placeholder="Buscar..."
value={busqueda}
onChange={(e)=>
setBusqueda(
e.target.value
)
}
/>

</div>


<div className="col-md-3">

<select
className="form-select"
value={estadoFiltro}
onChange={(e)=>

setEstadoFiltro(
e.target.value
)

}
>

<option value="">
Todos
</option>

<option>
Abierto
</option>

<option>
Cerrado
</option>

</select>

</div>


<div className="col-md-3">

<select
className="form-select"
value={ordenarPor}
onChange={(e)=>

setOrdenarPor(
e.target.value
)

}
>

<option value="id">

Ordenar por ID

</option>

<option value="titulo">

Ordenar por título

</option>

</select>

</div>

</div>

<div className="card p-3 shadow">

<div className="table-responsive">

<table className="table">

<thead>

<tr>

<th>ID</th>
<th>Título</th>
<th>Prioridad</th>
<th>Estado</th>
<th>Usuario</th>
<th>Acciones</th>

</tr>

</thead>

<tbody>

{

ticketsPagina.map(
ticket=>(

<tr
key={ticket.id}
>

<td>

{ticket.id}

</td>

<td>

<Link
to={`/ticket/${ticket.id}`}
>

{ticket.titulo}

</Link>

</td>

<td>

{ticket.prioridad}

</td>

<td>

<span
className={

`badge ${
ticket.estado==="Abierto"
?
"bg-warning"
:
"bg-success"
}`

}
>

{ticket.estado}

</span>

</td>

<td>

{
ticket.usuario
?.nombre
}

</td>

<td>

<button
className="
btn
btn-primary
btn-sm
me-2"
onClick={()=>

cambiarEstado(

ticket.id,

ticket.estado===
"Abierto"

?

"Cerrado"

:

"Abierto"

)

}
>

Estado

</button>

<Link
to={`/editar-ticket/${ticket.id}`}
className="
btn
btn-warning
btn-sm
me-2"
>

Editar

</Link>

{

usuario?.rol==="Admin"
&&

<button
className="
btn
btn-danger
btn-sm"
onClick={()=>

eliminarTicket(
ticket.id
)

}
>

Eliminar

</button>

}

</td>

</tr>

)

)

}

</tbody>

</table>

</div>

<div className="mt-3">

{

[...Array(totalPaginas)]

.map((_,index)=>(

<button
key={index}
className={`

btn
me-2

${

paginaActual===

index+1

?

"btn-dark"

:

"btn-outline-dark"

}

`}
onClick={()=>

setPaginaActual(
index+1
)

}
>

{index+1}

</button>

))

}

</div>

</div>

</div>

</div>

);

}

export default Tickets;