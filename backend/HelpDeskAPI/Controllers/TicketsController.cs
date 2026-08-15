using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using HelpDeskAPI.Data;
using HelpDeskAPI.Models;

namespace HelpDeskAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TicketsController : ControllerBase
{
    private readonly AppDbContext _context;

    public TicketsController(AppDbContext context)
    {
        _context = context;
    }

    // ==========================
    // OBTENER TODOS LOS TICKETS
    // Solo Admin y Tecnico
    // GET: api/tickets
    // ==========================
    [Authorize(Roles = "Admin,Tecnico")]
    [HttpGet]
    public IActionResult ObtenerTickets()
    {
        var tickets = _context.Tickets
            .Include(t => t.Usuario)
            .Include(t => t.Tecnico)
            .Select(t => new
            {
                t.Id,
                t.Titulo,
                t.Descripcion,
                t.Categoria,
                t.Prioridad,
                t.Estado,
                t.UsuarioId,

                Usuario = t.Usuario == null ? null : new
                {
                    t.Usuario.Id,
                    t.Usuario.Nombre,
                    t.Usuario.Email,
                    t.Usuario.Rol
                },

                t.TecnicoId,

                Tecnico = t.Tecnico == null ? null : new
                {
                    t.Tecnico.Id,
                    t.Tecnico.Nombre,
                    t.Tecnico.Email,
                    t.Tecnico.Rol
                }
            })
            .ToList();

        return Ok(tickets);
    }

    // ==========================
    // OBTENER TICKET POR ID
    // Todos autenticados
    // GET: api/tickets/1
    // ==========================
    [HttpGet("{id}")]
    public IActionResult ObtenerTicketPorId(int id)
    {
        var ticket = _context.Tickets
            .Include(t => t.Usuario)
            .Include(t => t.Tecnico)
            .Where(t => t.Id == id)
            .Select(t => new
            {
                t.Id,
                t.Titulo,
                t.Descripcion,
                t.Categoria,
                t.Prioridad,
                t.Estado,
                t.UsuarioId,

                Usuario = t.Usuario == null ? null : new
                {
                    t.Usuario.Id,
                    t.Usuario.Nombre,
                    t.Usuario.Email,
                    t.Usuario.Rol
                },

                t.TecnicoId,

                Tecnico = t.Tecnico == null ? null : new
                {
                    t.Tecnico.Id,
                    t.Tecnico.Nombre,
                    t.Tecnico.Email,
                    t.Tecnico.Rol
                }
            })
            .FirstOrDefault();

        if (ticket == null)
        {
            return NotFound("Ticket no encontrado");
        }

        return Ok(ticket);
    }

    // ==========================
    // CREAR TICKET
    // Admin y Usuario
    // POST: api/tickets
    // ==========================
    [Authorize(Roles = "Admin,Usuario")]
    [HttpPost]
    public IActionResult CrearTicket(Ticket ticket)
    {
        var usuarioIdClaim = User.FindFirst("Id");

        if (usuarioIdClaim == null)
        {
            return Unauthorized("Usuario inválido");
        }

        ticket.UsuarioId = int.Parse(usuarioIdClaim.Value);

        _context.Tickets.Add(ticket);

        _context.SaveChanges();

        // Recargar con relaciones
        var ticketCreado = _context.Tickets
            .Include(t => t.Usuario)
            .Include(t => t.Tecnico)
            .Where(t => t.Id == ticket.Id)
            .Select(t => new
            {
                t.Id,
                t.Titulo,
                t.Descripcion,
                t.Categoria,
                t.Prioridad,
                t.Estado,
                t.UsuarioId,

                Usuario = t.Usuario == null ? null : new
                {
                    t.Usuario.Id,
                    t.Usuario.Nombre,
                    t.Usuario.Email,
                    t.Usuario.Rol
                },

                t.TecnicoId,

                Tecnico = t.Tecnico == null ? null : new
                {
                    t.Tecnico.Id,
                    t.Tecnico.Nombre,
                    t.Tecnico.Email,
                    t.Tecnico.Rol
                }
            })
            .FirstOrDefault();

        return Ok(ticketCreado);
    }

    // ==========================
    // ACTUALIZAR TICKET
    // Admin y Tecnico
    // PUT: api/tickets/1
    // ==========================
    [Authorize(Roles = "Admin,Tecnico")]
    [HttpPut("{id}")]
    public IActionResult ActualizarTicket(
        int id,
        Ticket ticketActualizado)
    {
        var ticket = _context.Tickets.Find(id);

        if (ticket == null)
        {
            return NotFound("Ticket no encontrado");
        }

        ticket.Titulo = ticketActualizado.Titulo;
        ticket.Descripcion = ticketActualizado.Descripcion;
        ticket.Categoria = ticketActualizado.Categoria;
        ticket.Prioridad = ticketActualizado.Prioridad;
        ticket.Estado = ticketActualizado.Estado;
        ticket.TecnicoId = ticketActualizado.TecnicoId;

        _context.SaveChanges();

        return Ok(ticket);
    }

    // ==========================
    // ASIGNAR TÉCNICO
    // Solo Admin
    // PUT: api/tickets/1/asignar-tecnico/2
    // ==========================
    [Authorize(Roles = "Admin")]
    [HttpPut("{ticketId}/asignar-tecnico/{tecnicoId}")]
    public IActionResult AgregarTecnicoTicket(
        int ticketId,
        int tecnicoId)
    {
        var ticket = _context.Tickets.Find(ticketId);

        if (ticket == null)
        {
            return NotFound("Ticket no encontrado");
        }

        var tecnico = _context.Usuarios
            .FirstOrDefault(u =>
                u.Id == tecnicoId &&
                u.Rol == "Tecnico");

        if (tecnico == null)
        {
            return BadRequest(
                "El usuario seleccionado no es técnico"
            );
        }

        ticket.TecnicoId = tecnicoId;

        _context.SaveChanges();

        return Ok(ticket);
    }

    // ==========================
    // CAMBIAR ESTADO
    // Admin y Tecnico
    // PUT: api/tickets/estado/1
    // ==========================
    [Authorize(Roles = "Admin,Tecnico")]
    [HttpPut("estado/{id}")]
    public IActionResult CambiarEstadoTicket(
        int id,
        [FromBody] string nuevoEstado)
    {
        var ticket = _context.Tickets.Find(id);

        if (ticket == null)
        {
            return NotFound("Ticket no encontrado");
        }

        ticket.Estado = nuevoEstado;

        _context.SaveChanges();

        return Ok(ticket);
    }

    // ==========================
    // ELIMINAR TICKET
    // Solo Admin
    // DELETE: api/tickets/1
    // ==========================
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public IActionResult EliminarTicket(int id)
    {
        var ticket = _context.Tickets.Find(id);

        if (ticket == null)
        {
            return NotFound("Ticket no encontrado");
        }

        _context.Tickets.Remove(ticket);

        _context.SaveChanges();

        return Ok("Ticket eliminado correctamente");
    }
}