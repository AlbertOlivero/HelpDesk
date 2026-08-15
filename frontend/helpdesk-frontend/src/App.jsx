import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Usuarios from "./pages/admin/Usuarios";
import Tecnicos from "./pages/admin/Tecnicos";
import CrearUsuario from "./pages/admin/CrearUsuario";

import Dashboard from "./pages/admin/Dashboard";
import Tickets from "./pages/admin/Tickets";
import TicketDetalle from "./pages/admin/TicketDetalle";
import EditarTicket from "./pages/admin/EditarTicket";
import CrearTicket from "./pages/admin/CrearTicket";

import ThemeToggle from "./components/ThemeToggle";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            {/* Aquí agregamos el ThemeToggle */}
            <ThemeToggle />

            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/usuarios"
                    element={
                        <ProtectedRoute>
                            <Usuarios />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/crear-usuario"
                    element={
                        <ProtectedRoute>
                            <CrearUsuario />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/tickets"
                    element={
                        <ProtectedRoute>
                            <Tickets />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/tecnicos"
                    element={
                        <ProtectedRoute>
                            <Tecnicos />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/ticket/:id"
                    element={
                        <ProtectedRoute>
                            <TicketDetalle />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/editar-ticket/:id"
                    element={
                        <ProtectedRoute>
                            <EditarTicket />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/crear-ticket"
                    element={
                        <ProtectedRoute>
                            <CrearTicket />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
