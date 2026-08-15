using Microsoft.AspNetCore.Mvc;
using HelpDeskAPI.Data;
using HelpDeskAPI.Models;

namespace HelpDeskAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly AppDbContext _context;

    public UsuariosController(AppDbContext context)
    {
        _context = context;
    }

    // ==========================
    // OBTENER TODOS LOS USUARIOS
    // GET: api/usuarios
    // ==========================
    [HttpGet]
    public IActionResult ObtenerUsuarios()
    {
        var usuarios = _context.Usuarios.ToList();

        return Ok(usuarios);
    }

    // ==========================
    // OBTENER USUARIO POR ID
    // GET: api/usuarios/1
    // ==========================
    [HttpGet("{id}")]
    public IActionResult ObtenerUsuarioPorId(int id)
    {
        var usuario = _context.Usuarios.Find(id);

        if (usuario == null)
        {
            return NotFound("Usuario no encontrado");
        }

        return Ok(usuario);
    }

    // ==========================
    // CREAR USUARIO
    // POST: api/usuarios
    // ==========================
    [HttpPost]
    public IActionResult CrearUsuario(Usuario usuario)
    {
        _context.Usuarios.Add(usuario);

        _context.SaveChanges();

        return Ok(usuario);
    }

    // ==========================
    // ACTUALIZAR USUARIO
    // PUT: api/usuarios/1
    // ==========================
    [HttpPut("{id}")]
    public IActionResult ActualizarUsuario(int id, Usuario usuarioActualizado)
    {
        var usuario = _context.Usuarios.Find(id);

        if (usuario == null)
        {
            return NotFound("Usuario no encontrado");
        }

        usuario.Nombre = usuarioActualizado.Nombre;
        usuario.Email = usuarioActualizado.Email;
        usuario.Password = usuarioActualizado.Password;
        usuario.Rol = usuarioActualizado.Rol;

        _context.SaveChanges();

        return Ok(usuario);
    }

    // ==========================
    // ELIMINAR USUARIO
    // DELETE: api/usuarios/1
    // ==========================
    [HttpDelete("{id}")]
    public IActionResult EliminarUsuario(int id)
    {
        var usuario = _context.Usuarios.Find(id);

        if (usuario == null)
        {
            return NotFound("Usuario no encontrado");
        }

        _context.Usuarios.Remove(usuario);

        _context.SaveChanges();

        return Ok("Usuario eliminado correctamente");
    }
}