using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Blisskiss2.Models
{
    public class Product
    {
        [Key]
        public int ProductId { get; set; }

        [Required]
        [StringLength(100)]
        public string ProductName { get; set; }

        [Required]
        public string? Description { get; set; }

        [Required]
        public float Price { get; set; }

        [Required]
        public string? Category { get; set; }
        
        [DataType(DataType.Upload)]
        [NotMapped]
        public IFormFile Image { get; set; }
        public String? ImagePath { get; set; }
    }

}
