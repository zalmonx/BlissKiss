using System.ComponentModel.DataAnnotations;

namespace Blisskiss2.Models
{
    public class ShippingAddress
    {
        [Key]
        public int AddressId { get; set; }

        [Required]
        public string AddressLine { get; set; }

        public string City { get; set; }

        public string PostalCode { get; set; }

        public string Country { get; set; }

        public int UserId { get; set; }

        public User User { get; set; }
    }

}
