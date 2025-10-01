using System.ComponentModel.DataAnnotations;

namespace AppYoutube.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required, MaxLength(120)]
        public string Username { get; set; }

        [Required, MaxLength(200)]
        public string Email { get; set; }

        // Em produção: armazenar hash + salt
        public string? PasswordHash { get; set; }
    }
}
