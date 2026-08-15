import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
}
from "chart.js";

import {
    Doughnut,
    Bar
}
from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
);

function Dashboard() {

    const [tickets, setTickets] =
    useState([]);

    const usuario =
    JSON.parse(
        localStorage.getItem(
            "usuario"
        )
    );

    const obtenerTickets =
    async ()=>{

        try{

            const response =
            await API.get(
                "/tickets"
            );

            setTickets(
                response.data
            );

        }catch{

            alert(
                "Error cargando dashboard"
            );

        }

    };

    useEffect(()=>{

        obtenerTickets();

    },[]);


    //==================
    // ESTADÍSTICAS
    //==================

    const abiertos =
    tickets.filter(
        t=>t.estado==="Abierto"
    ).length;

    const cerrados =
    tickets.filter(
        t=>t.estado==="Cerrado"
    ).length;


    //==================
    // PRIORIDADES
    //==================

    const alta =
    tickets.filter(
        t=>t.prioridad==="Alta"
    ).length;

    const media =
    tickets.filter(
        t=>t.prioridad==="Media"
    ).length;

    const baja =
    tickets.filter(
        t=>t.prioridad==="Baja"
    ).length;


    //==================
    // KPIs
    //==================

    const tecnicosAsignados =
    tickets.filter(
        t=>t.tecnicoId !== null
    ).length;


    const porcentajeCerrados =

    tickets.length>0

    ?

    Math.round(
        (cerrados/tickets.length)
        *100
    )

    :

    0;


    //==================
    // CATEGORÍAS
    //==================

    const categorias={};

    tickets.forEach(ticket=>{

        const categoria=
        ticket.categoria
        ||
        "Sin categoría";

        categorias[categoria]=

        (categorias[categoria]||0)+1;

    });


    //==================
    // COLORES
    //==================

    const colores=[

        "#0d6efd",
        "#20c997",
        "#ffc107",
        "#dc3545",
        "#6f42c1",
        "#fd7e14",
        "#198754",
        "#6610f2"

    ];


    //==================
    // DONUT
    //==================

    const pieData={

        labels:[

            "Abiertos",
            "Cerrados"

        ],

        datasets:[{

            data:[

                abiertos,
                cerrados

            ],

            backgroundColor:[

                "#ffc107",
                "#198754"

            ],

            borderWidth:0,
            hoverOffset:20

        }]
    };


    //==================
    // CATEGORIAS
    //==================

    const barData={

        labels:
        Object.keys(
            categorias
        ),

        datasets:[{

            label:"Tickets",

            data:
            Object.values(
                categorias
            ),

            backgroundColor:
            colores,

            borderRadius:10

        }]

    };


    //==================
    // PRIORIDADES
    //==================

    const prioridadData={

        labels:[

            "Alta",
            "Media",
            "Baja"

        ],

        datasets:[{

            label:"Prioridades",

            data:[

                alta,
                media,
                baja

            ],

            backgroundColor:[

                "#dc3545",
                "#ffc107",
                "#198754"

            ],

            borderRadius:10

        }]

    };


    const textoColor =

    document.body.classList.contains(
        "bg-dark"
    )

    ?

    "white"

    :

    "black";


    const chartOptions={

        responsive:true,

        plugins:{

            legend:{

                labels:{

                    color:
                    textoColor

                }

            }

        },

        scales:{

            y:{

                ticks:{

                    color:
                    textoColor

                },

                grid:{

                    color:
                    "rgba(150,150,150,.2)"

                }

            },

            x:{

                ticks:{

                    color:
                    textoColor

                },

                grid:{

                    color:
                    "rgba(150,150,150,.2)"

                }

            }

        }

    };


    return(

<div className="d-flex">

<Sidebar/>

<div className="container-fluid p-4">

<h2 className="mb-4">

Bienvenido {usuario?.nombre}

</h2>


{/* TARJETAS */}

<div className="row">

<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h5>Total Tickets</h5>

<h1>

{tickets.length}

</h1>

</div>

</div>


<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h5>Abiertos</h5>

<h1 className="text-warning">

{abiertos}

</h1>

</div>

</div>


<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h5>Cerrados</h5>

<h1 className="text-success">

{cerrados}

</h1>

</div>

</div>

</div>


{/* KPI */}

<div className="row">

<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h6>

Tickets asignados

</h6>

<h2 className="text-primary">

{tecnicosAsignados}

</h2>

</div>

</div>


<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h6>

% Cerrados

</h6>

<h2 className="text-success">

{porcentajeCerrados}%

</h2>

</div>

</div>


<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h6>

Pendientes

</h6>

<h2 className="text-danger">

{abiertos}

</h2>

</div>

</div>

</div>



{/* GRÁFICAS */}

<div className="row">

<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h4
className="
text-center
mb-4"
>

Estado Tickets

</h4>

<Doughnut
data={pieData}
/>

</div>

</div>



<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h4
className="
text-center
mb-4"
>

Categorías

</h4>

<Bar
data={barData}
options={chartOptions}
/>

</div>

</div>



<div className="col-md-4">

<div className="card shadow p-4 mb-4">

<h4
className="
text-center
mb-4"
>

Prioridades

</h4>

<Bar
data={prioridadData}
options={chartOptions}
/>

</div>

</div>

</div>


</div>

</div>

    );

}

export default Dashboard;