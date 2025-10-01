using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AppYoutube.Context;
using AppYoutube.Models;

namespace AppYoutube.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChannelsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChannelsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Channel>>> GetChannels()
        {
            return await _context.Channels.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Channel>> CreateChannel(Channel channel)
        {
            _context.Channels.Add(channel);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetChannels), new { id = channel.Id }, channel);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteChannel(int id)
        {
            var channel = await _context.Channels.FindAsync(id);
            if (channel == null) return NotFound();
            _context.Channels.Remove(channel);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
