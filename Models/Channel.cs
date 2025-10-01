using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace AppYoutube.Models
{
    public class Channel
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Description { get; set; }
        public ICollection<Video>? Videos { get; set; }
    }
}
