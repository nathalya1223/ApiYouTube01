using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AppYoutube.Context;
using AppYoutube.Models;

namespace AppYoutube.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _ctx;
        public UsersController(AppDbContext ctx) => _ctx = ctx;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _ctx.Users.ToListAsync());

        [HttpPost]
        public async Task<IActionResult> Create(User user)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            _ctx.Users.Add(user);
            await _ctx.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = user.Id }, user);
        }
    }
}
