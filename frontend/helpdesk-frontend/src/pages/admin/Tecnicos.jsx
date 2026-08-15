import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

import {
FaTools,
FaSearch,
FaTrash,
FaEdit
}
from "react-icons/fa";

function Tecnicos(){

const [tecnicos,setTecnicos]=
useState([]);

const [busqueda,setBusqueda]=
useState("");

const [paginaActual,setPaginaActual]=
useState(1);

const tecnicosPorPagina=5;


const obtenerTecnicos=
async()=>{

try{

const response=
await API.get(
"/usuarios"
);

const soloTecnicos=

response.data.filter(
usuario=>

usuario.rol===
"Tecnico"
);

setTecnicos(
soloTecnicos
);

}

catch{

alert(
"Error cargando técnicos"
);

}

};


useEffect(()=>{

obtenerTecnicos();

},[]);


const eliminarTecnico=
async(id)=>{

const confirmar=

window.confirm(
"¿Eliminar técnico?"
);

if(!confirmar)
return;


try{

await API.delete(
`/usuarios/${id}`
);

obtenerTecnicos();

}

catch{

alert(
"Error eliminando técnico"
);

}

};


const tecnicosFiltrados=

tecnicos.filter(
tecnico=>

tecnico.nombre
.toLowerCase()
.includes(
busqueda.toLowerCase()
)

);


const ultimo=

paginaActual*
tecnicosPorPagina;

const primero=

ultimo-
tecnicosPorPagina;


const tecnicosPagina=

tecnicosFiltrados.slice(
primero,
ultimo
);


const totalPaginas=

Math.ceil(
tecnicosFiltrados.length/
tecnicosPorPagina
);


return(

<div className="d-flex">

<Sidebar/>

<div
className="
container-fluid
p-4"
>

<div
className="
d-flex
justify-content-between
align-items-center
mb-4"
>

<div>

<h2
style={{
fontWeight:"700"
}}
>

Técnicos

</h2>

<p
className="
text-secondary"
>

Gestiona técnicos del sistema

</p>

</div>

<button
className="
btn
btn-warning
shadow"
>

<FaTools/>

<span className="ms-2">

Nuevo técnico

</span>

</button>

</div>


<div
className="
card
shadow-lg
border-0
p-4"
style={{

borderRadius:"20px",
background:"var(--bs-body-bg)"

}}
>

<div
className="
row
mb-4"
>

<div
className="
col-md-6"
>

<div
className="
input-group"
>

<span
className="
input-group-text"
>

<FaSearch/>

</span>

<input
type="text"
className="
form-control"
placeholder="
Buscar técnico..."
value={
busqueda
}
onChange={(e)=>

setBusqueda(
e.target.value
)

}
/>

</div>

</div>

</div>


<div
className="
table-responsive"
>

<table
className="
table
align-middle"
>

<thead>

<tr>

<th>ID</th>
<th>Nombre</th>
<th>Email</th>
<th>Rol</th>
<th>Acciones</th>

</tr>

</thead>

<tbody>

{

tecnicosPagina.map(
tecnico=>(

<tr
key={
tecnico.id
}
>

<td>

{tecnico.id}

</td>

<td>

{tecnico.nombre}

</td>

<td>

{tecnico.email}

</td>

<td>

<span
className="
badge
bg-warning"
>

{tecnico.rol}

</span>

</td>

<td>

<button
className="
btn
btn-warning
btn-sm
me-2"
>

<FaEdit/>

</button>

<button
className="
btn
btn-danger
btn-sm"
onClick={()=>

eliminarTecnico(
tecnico.id
)

}
>

<FaTrash/>

</button>

</td>

</tr>

)

)

}

</tbody>

</table>

</div>


<div
className="
mt-4
d-flex
justify-content-center"
>

{

[
...Array(
totalPaginas
)
]

.map((_,index)=>(

<button

key={index}

className={

`btn me-2 ${
paginaActual===
index+1
?
"btn-dark"
:
"btn-outline-dark"
}`

}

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

export default Tecnicos;