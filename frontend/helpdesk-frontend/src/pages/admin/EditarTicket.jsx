import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

function EditarTicket() {

    const { id } =
        useParams();

    const navigate =
        useNavigate();

    const [titulo, setTitulo] =
        useState("");

    const [
        descripcion,
        setDescripcion
    ] = useState("");

    const [
        categoria,
        setCategoria
    ] = useState("");

    const [
        prioridad,
        setPrioridad
    ] = useState("");

    const cargarTicket =
    async () => {

        try {

            const response =
            await API.get(
                `/tickets/${id}`
            );

            const ticket =
            response.data;

            setTitulo(
                ticket.titulo
            );

            setDescripcion(
                ticket.descripcion
            );

            setCategoria(
                ticket.categoria
            );

            setPrioridad(
                ticket.prioridad
            );

        } catch {

            alert(
                "Error cargando ticket"
            );
        }
    };

    useEffect(() => {

        cargarTicket();

    }, []);

    const actualizarTicket =
    async (e) => {

        e.preventDefault();

        try {

            await API.put(
                `/tickets/${id}`,
                {
                    titulo,
                    descripcion,
                    categoria,
                    prioridad,
                    estado:
                    "Abierto"
                }
            );

            alert(
                "Ticket actualizado"
            );

            navigate(
                "/tickets"
            );

        } catch {

            alert(
                "Error actualizando"
            );
        }
    };

    return (

        <div className="d-flex">

            <Sidebar />

            <div
            className="
            container
            p-4"
            >

                <div
                className="
                card
                shadow
                p-4"
                >

                    <h2>

                        Editar Ticket

                    </h2>

                    <form
                    onSubmit={
                    actualizarTicket
                    }
                    >

                        <input
                        className="
                        form-control
                        mb-3"
                        value={
                        titulo
                        }
                        onChange={
                        e =>
                        setTitulo(
                        e.target.value
                        )
                        }
                        />

                        <textarea
                        className="
                        form-control
                        mb-3"
                        value={
                        descripcion
                        }
                        onChange={
                        e =>
                        setDescripcion(
                        e.target.value
                        )
                        }
                        />

                        <input
                        className="
                        form-control
                        mb-3"
                        value={
                        categoria
                        }
                        onChange={
                        e =>
                        setCategoria(
                        e.target.value
                        )
                        }
                        />

                        <select
                        className="
                        form-control
                        mb-3"
                        value={
                        prioridad
                        }
                        onChange={
                        e =>
                        setPrioridad(
                        e.target.value
                        )
                        }
                        >

                            <option>
                                Alta
                            </option>

                            <option>
                                Media
                            </option>

                            <option>
                                Baja
                            </option>

                        </select>

                        <button
                        className="
                        btn
                        btn-primary"
                        >

                        Guardar cambios

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default EditarTicket;