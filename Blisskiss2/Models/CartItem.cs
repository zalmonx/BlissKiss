using System.ComponentModel.DataAnnotations;

namespace Blisskiss2.Models
{
    public class CartItem
    {
        [Key]
        public int CartItemId { get; set; }

        [Required]
        public int ProductId { get; set; }

        public Product Product { get; set; }

        [Required]
        public int Quantity { get; set; }

        [Required]
        public int UserId { get; set; }

        public User User { get; set; }

        // เพิ่ม Price ที่ใช้ในตอนเพิ่มสินค้า
        [Required]
        public float Price { get; set; } // เก็บราคาต่อชิ้น ณ ขณะที่เพิ่มในตะกร้า
    }

}
