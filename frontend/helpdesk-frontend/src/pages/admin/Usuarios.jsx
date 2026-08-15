import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";
import { Link } from "react-router-dom";

function Usuarios() {

const [usuarios,setUsuarios]=
useState([]);

const [busqueda,setBusqueda]=
useState("");

const obtenerUsuarios=
async()=>{

try{

const response=
await API.get(
"/usuarios"
);

setUsuarios(
response.data
);

}
catch{

alert(
"Error cargando usuarios"
);

}

};

useEffect(()=>{

obtenerUsuarios();

},[]);

const eliminarUsuario=
async(id)=>{

const confirmar=
window.confirm(
"¿Eliminar usuario?"
);

if(!confirmar)
return;

try{

await API.delete(
`/usuarios/${id}`
);

obtenerUsuarios();

}
catch{

alert(
"Error eliminando usuario"
);

}

};

const usuariosFiltrados=
usuarios.filter(usuario=>

usuario.nombre
.toLowerCase()
.includes(
busqueda.toLowerCase()
)

);

return(

<div className="d-flex">

<Sidebar/>

<div
className="container-fluid p-4"
>

<div
className="
d-flex
justify-content-between
align-items-center
mb-4"
>

<h2>

Usuarios

</h2>

<Link
to="/crear-usuario"
className="
btn
btn-primary"
>

+ Crear Usuario

</Link>

</div>

<div
className="
card
shadow
p-4
border-0"
style={{

borderRadius:
"20px"

}}
>

<input
className="
form-control
mb-4"
placeholder=
"Buscar usuario..."
value={busqueda}
onChange={(e)=>

setBusqueda(
e.target.value
)

}
/>

<table
className="table"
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

usuariosFiltrados.map(
usuario=>(

<tr
key={
usuario.id
}
>

<td>
{usuario.id}
</td>

<td>
{usuario.nombre}
</td>

<td>
{usuario.email}
</td>

<td>

<span
className={`badge ${

usuario.rol==="Admin"

?

"bg-danger"

:

usuario.rol==="Tecnico"

?

"bg-warning"

:

"bg-success"

}`}

>

{usuario.rol}

</span>

</td>

<td>

<Link
to={`/editar-usuario/${usuario.id}`}
className="
btn
btn-warning
btn-sm
me-2"
>

Editar

</Link>

<button
className="
btn
btn-danger
btn-sm"
onClick={()=>

eliminarUsuario(
usuario.id
)

}
>

Eliminar

</button>

</td>

</tr>

)

)

}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default Usuarios;