namespace Blisskiss2.Models
{
    public class PaymentViewModel
    {
        public List<CartItem> CartItems { get; set; }
        public float TotalAmount { get; set; }
        public string ShippingAddress { get; set; }
        public string ShippingMethod { get; set; }
        public string PaymentMethod { get; set; }
    }


}
