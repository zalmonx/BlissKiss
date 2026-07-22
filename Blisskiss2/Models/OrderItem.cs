namespace Blisskiss2.Models
{
    public class OrderItem
    {
        public int OrderItemId { get; set; } // Primary key
        public int OrderId { get; set; } // Foreign key to Order
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public float Price { get; set; }

        public Order Order { get; set; } // Navigation property
        public Product Product { get; set; } // Navigation property
    }
}
