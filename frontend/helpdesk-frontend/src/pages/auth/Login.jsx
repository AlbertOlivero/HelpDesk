import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const iniciarSesion = async (e) => {

    e.preventDefault();

    try {

        const response = await API.post(
            "/auth/login",
            {
                email,
                password
            }
        );

        localStorage.setItem(
            "token",
            response.data.token
        );

        localStorage.setItem(
            "usuario",
            JSON.stringify(response.data.usuario)
        );

        navigate("/dashboard");

        } catch {

            alert("Credenciales incorrectas");
        }
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-4">

                    <div className="card p-4">

                        <h2 className="text-center mb-4">
                            HelpDesk Login
                        </h2>

                        <form onSubmit={iniciarSesion}>

                            <input
                                type="email"
                                className="form-control mb-3"
                                placeholder="Correo"
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Contraseña"
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                            />

                            <button className="btn btn-primary w-100">
                                Iniciar Sesión
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;