using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Blisskiss2.Models
{
    public class User
    {
        [Key]
        public int UserId { get; set; }

        [Required]
        public string Name { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        [Required]
        public string PasswordHash { get; set; }
        [Compare("PasswordHash", ErrorMessage = "Don't Match Pass")]
        public String? PasswordConfirmation { get; set; }

        [DataType(DataType.Upload)]
        [NotMapped]
        public IFormFile? ProfilePic { get; set; }
        public String? ProfilePicturePath { get; set; }

        public ICollection<Order>? Orders { get; set; }
        
        public bool IsAdmin { get; set; } // True สำหรับ Admin
    }

}
