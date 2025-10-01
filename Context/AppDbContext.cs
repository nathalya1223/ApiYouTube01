using AppYoutube.Models;
using Microsoft.EntityFrameworkCore;

namespace AppYoutube.Context
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Channel> Channels { get; set; } = null!;
        public DbSet<Video> Videos { get; set; } = null!;
    }
}


