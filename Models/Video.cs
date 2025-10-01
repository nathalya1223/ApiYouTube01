using System;
using System.ComponentModel.DataAnnotations;

namespace AppYoutube.Models
{
    public class Video
    {
        public int Id { get; set; }
        public string Title { get; set; } = null!;
        public string Url { get; set; } = null!;
        public string? Description { get; set; }
        public DateTime PublishedAt { get; set; } = DateTime.Now;

        public int ChannelId { get; set; }
        public Channel? Channel { get; set; }
    }
}
