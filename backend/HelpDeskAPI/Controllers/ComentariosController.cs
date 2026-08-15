using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using HelpDeskAPI.Data;
using HelpDeskAPI.Models;
using System.Security.Claims;

namespace HelpDeskAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ComentariosController : ControllerBase
{
    private readonly AppDbContext _context;

    public ComentariosController(AppDbContext context)
    {
        _context = context;
    }

    // ==========================
    // OBTENER TODOS LOS COMENTARIOS
    // Admin y Tecnico
    // GET: api/comentarios
    // ==========================
    [Authorize(Roles = "Admin,Tecnico")]
    [HttpGet]
    public IActionResult ObtenerComentarios()
    {
        var comentarios = _context.Comentarios
            .Include(c => c.Usuario)
            .Select(c => new
            {
                c.Id,
                c.Mensaje,
                c.Fecha,
                c.TicketId,
                c.UsuarioId,

                Usuario = c.Usuario == null
                ? null
                : new
                {
                    c.Usuario.Id,
                    c.Usuario.Nombre,
                    c.Usuario.Email,
                    c.Usuario.Rol
                }
            })
            .ToList();

        return Ok(comentarios);
    }

    // ==========================
    // OBTENER COMENTARIOS POR TICKET
    // Todos autenticados
    // GET: api/comentarios/ticket/1
    // ==========================
    [HttpGet("ticket/{ticketId}")]
    public IActionResult ObtenerComentariosPorTicket(
        int ticketId)
    {
        var comentarios = _context.Comentarios
            .Include(c => c.Usuario)
            .Where(c => c.TicketId == ticketId)
            .OrderBy(c => c.Fecha)
            .Select(c => new
            {
                c.Id,
                c.Mensaje,
                c.Fecha,
                c.TicketId,
                c.UsuarioId,

                Usuario = c.Usuario == null
                ? null
                : new
                {
                    c.Usuario.Id,
                    c.Usuario.Nombre,
                    c.Usuario.Email,
                    c.Usuario.Rol
                }
            })
            .ToList();

        return Ok(comentarios);
    }

    // ==========================
    // CREAR COMENTARIO
    // Todos autenticados
    // POST: api/comentarios
    // ==========================
    [HttpPost]
    public IActionResult CrearComentario(
        Comentario comentario)
    {
        var usuarioId = int.Parse(
            User.FindFirst("Id")!.Value
        );

        comentario.UsuarioId = usuarioId;
        comentario.Fecha = DateTime.Now;

        _context.Comentarios.Add(comentario);

        _context.SaveChanges();

        return Ok(comentario);
    }

    // ==========================
    // ELIMINAR COMENTARIO
    // Solo Admin
    // DELETE: api/comentarios/1
    // ==========================
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public IActionResult EliminarComentario(
        int id)
    {
        var comentario =
            _context.Comentarios.Find(id);

        if (comentario == null)
        {
            return NotFound(
                "Comentario no encontrado"
            );
        }

        _context.Comentarios.Remove(comentario);

        _context.SaveChanges();

        return Ok(
            "Comentario eliminado correctamente"
        );
    }
}