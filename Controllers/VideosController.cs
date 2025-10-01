using AppYoutube.Context;
using AppYoutube.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class VideosController : ControllerBase
{
    private readonly AppDbContext _context;

    public VideosController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Video>>> GetVideos()
    {
        return await _context.Videos.Include(v => v.Channel).ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<Video>> CreateVideo(Video video)
    {
        _context.Videos.Add(video);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetVideos), new { id = video.Id }, video);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteVideo(int id)
    {
        var video = await _context.Videos.FindAsync(id);
        if (video == null) return NotFound();
        _context.Videos.Remove(video);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}


