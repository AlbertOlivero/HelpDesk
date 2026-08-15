import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import API from "../../api/axios";

function TicketDetalle() {

    const { id } = useParams();

    const [ticket, setTicket] =
        useState(null);

    const [comentarios, setComentarios] =
        useState([]);

    const [mensaje, setMensaje] =
        useState("");

    const usuario =
        JSON.parse(
            localStorage.getItem("usuario")
        );

    // ========================
    // OBTENER TICKET
    // ========================

    const obtenerTicket =
    async () => {

        try {

            const response =
                await API.get(
                    `/tickets/${id}`
                );

            setTicket(
                response.data
            );

        } catch {

            alert(
                "Error cargando ticket"
            );
        }
    };

    // ========================
    // OBTENER COMENTARIOS
    // ========================

    const obtenerComentarios =
    async () => {

        try {

            const response =
                await API.get(
                    `/comentarios/ticket/${id}`
                );

            setComentarios(
                response.data
            );

        } catch {

            alert(
                "Error cargando comentarios"
            );
        }
    };

    // ========================
    // AGREGAR COMENTARIO
    // ========================

    const agregarComentario =
    async (e) => {

        e.preventDefault();

        if (
            mensaje.trim() === ""
        ) {

            return alert(
                "Escriba un comentario"
            );
        }

        try {

            await API.post(
                "/comentarios",
                {
                    mensaje,
                    ticketId: Number(id),
                    usuarioId:
                    usuario?.id
                }
            );

            setMensaje("");

            obtenerComentarios();

        } catch {

            alert(
                "Error agregando comentario"
            );
        }
    };

    // ========================
    // CARGA INICIAL
    // ========================

    useEffect(() => {

        obtenerTicket();

        obtenerComentarios();

    }, [id]);

    // ========================

    if (!ticket)

        return (

            <div
            className="
            container
            mt-5"
            >

                <h3>

                    Cargando ticket...

                </h3>

            </div>
        );

    // ========================

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="container p-4">

                {/* Ticket */}

                <div
                className="
                card
                shadow
                p-4"
                >

                    <h2>

                        {ticket.titulo}

                    </h2>

                    <hr />

                    <p>

                        <strong>

                            Descripción:

                        </strong>

                        {" "}

                        {ticket.descripcion}

                    </p>

                    <p>

                        <strong>

                            Categoría:

                        </strong>

                        {" "}

                        {ticket.categoria}

                    </p>

                    <p>

                        <strong>

                            Prioridad:

                        </strong>

                        {" "}

                        {ticket.prioridad}

                    </p>

                    <p>

                        <strong>

                            Estado:

                        </strong>

                        {" "}

                        <span
                        className={`
                        badge
                        ${
                        ticket.estado ===
                        "Abierto"

                        ?

                        "bg-warning"

                        :

                        "bg-success"
                        }
                        `}
                        >

                            {ticket.estado}

                        </span>

                    </p>

                </div>

                {/* Comentarios */}

                <div
                className="
                card
                shadow
                mt-4
                p-4"
                >

                    <h3>

                        Comentarios

                    </h3>

                    <form
                    onSubmit={
                    agregarComentario
                    }
                    >

                        <textarea
                        className="
                        form-control
                        mb-3"
                        rows="3"
                        placeholder="
Escribe un comentario"
                        value={
                        mensaje
                        }
                        onChange={
                        e =>
                        setMensaje(
                        e.target.value
                        )
                        }
                        />

                        <button
                        className="
                        btn
                        btn-success"
                        >

                            Agregar comentario

                        </button>

                    </form>

                    <hr />

                    {

                    comentarios.length === 0 ?

                    (

                        <p>

                            No hay comentarios

                        </p>

                    )

                    :

                    comentarios.map(
                    comentario => (

                        <div
                        key={
                        comentario.id
                        }

                        className="
                        border
                        rounded
                        p-3
                        mb-3"
                        >

                            <strong>

                                {
                                comentario
                                .usuario
                                ?.nombre
                                }

                            </strong>

                            <small
                            className="
                            text-muted
                            ms-2"
                            >

                                {

                                new Date(
                                comentario.fecha
                                )
                                .toLocaleString()

                                }

                            </small>

                            <p
                            className="
                            mt-2
                            mb-0"
                            >

                                {
                                comentario
                                .mensaje
                                }

                            </p>

                        </div>

                    ))

                    }

                </div>

            </div>

        </div>
    );
}

export default TicketDetalle;