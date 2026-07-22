using System.ComponentModel.DataAnnotations;

namespace Blisskiss2.Models
{
    public class Order
    {
        [Key]
        public int OrderId { get; set; }

        public int UserId { get; set; }

        public User User { get; set; }

        public DateTime OrderDate { get; set; } = DateTime.Now;

        public float TotalAmount { get; set; }
        public string ShippingAddress { get; set; }
        public string ShippingMethod { get; set; }

        public string PaymentMethod { get; set; }

        public ICollection<CartItem>? Items { get; set; }
        public ICollection<OrderItem>? OItems { get; set; }
    }

}
