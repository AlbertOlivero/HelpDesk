using Microsoft.AspNetCore.Mvc;
using HelpDeskAPI.Data;
using HelpDeskAPI.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace HelpDeskAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _config;

    public AuthController(
        AppDbContext context,
        IConfiguration config)
    {
        _context = context;
        _config = config;
    }

    [HttpPost("login")]
    public IActionResult Login(Usuario login)
    {
        var usuario = _context.Usuarios
            .FirstOrDefault(u =>
                u.Email == login.Email &&
                u.Password == login.Password);

        if(usuario == null)
        {
            return Unauthorized(
                "Correo o contraseña incorrectos"
            );
        }

        var token = GenerarToken(usuario);

        return Ok(new
        {
            Token = token,
            Usuario = new
            {
                usuario.Id,
                usuario.Nombre,
                usuario.Email,
                usuario.Rol
            }
        });
    }
    [HttpPost("register")]
    public IActionResult Register(Usuario nuevoUsuario)
    {
        var existe = _context.Usuarios
            .Any(u => u.Email == nuevoUsuario.Email);

        if(existe)
        {
            return BadRequest(
                "El correo ya existe"
            );
        }

        nuevoUsuario.Rol = "Usuario";

        _context.Usuarios.Add(nuevoUsuario);

        _context.SaveChanges();

        return Ok(new
        {
            mensaje = "Usuario creado correctamente"
        });
    }

    private string GenerarToken(Usuario usuario)
    {
        var claims = new[]
        {
            new Claim(
                "Id",
                usuario.Id.ToString()),

            new Claim(
                ClaimTypes.Name,
                usuario.Nombre),

            new Claim(
                ClaimTypes.Email,
                usuario.Email),

            new Claim(
                ClaimTypes.Role,
                usuario.Rol)
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                _config["Jwt:Key"]!
            )
        );

        var credentials =
            new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

        var token = new JwtSecurityToken(
            issuer:_config["Jwt:Issuer"],
            audience:_config["Jwt:Audience"],
            claims:claims,
            expires:DateTime.Now.AddHours(2),
            signingCredentials:credentials
        );

        return new JwtSecurityTokenHandler()
            .WriteToken(token);
    }
}