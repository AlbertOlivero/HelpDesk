import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

function CrearUsuario(){

const navigate=
useNavigate();

const [usuario,setUsuario]=
useState({

nombre:"",
email:"",
password:"",
rol:"Usuario"

});

const guardar=
async(e)=>{

e.preventDefault();

try{

await API.post(
"/usuarios",
usuario
);

navigate(
"/usuarios"
);

}
catch{

alert(
"Error creando usuario"
);

}

};

return(

<div className="d-flex">

<Sidebar/>

<div className="container p-5">

<div
className="
card
shadow
border-0
p-5"
style={{

borderRadius:
"20px"

}}
>

<h2
className="mb-4"
>

Crear Usuario

</h2>

<form
onSubmit={
guardar
}
>

<input
className="
form-control
mb-3"
placeholder="Nombre"
onChange={(e)=>

setUsuario({

...usuario,
nombre:
e.target.value

})

}
/>

<input
className="
form-control
mb-3"
placeholder="Email"
onChange={(e)=>

setUsuario({

...usuario,
email:
e.target.value

})

}
/>

<input
type="password"
className="
form-control
mb-3"
placeholder="Contraseña"
onChange={(e)=>

setUsuario({

...usuario,
password:
e.target.value

})

}
/>

<select
className="
form-select
mb-4"
onChange={(e)=>

setUsuario({

...usuario,
rol:
e.target.value

})

}
>

<option>

Usuario

</option>

<option>

Tecnico

</option>

<option>

Admin

</option>

</select>

<button
className="
btn
btn-primary
w-100"
>

Guardar Usuario

</button>

</form>

</div>

</div>

</div>

);

}

export default CrearUsuario;