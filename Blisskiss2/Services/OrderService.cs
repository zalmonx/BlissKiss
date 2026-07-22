// Location: Blisskiss2/Services/OrderService.cs
using Blisskiss2.Data;
using Blisskiss2.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq;

namespace Blisskiss2.Services
{
    public class OrderService
    {
        private readonly BlisskissContext _context;

        public OrderService(BlisskissContext context)
        {
            _context = context;
        }

        public Order GetOrderById(int orderId)
        {
            return _context.Orders
                .Include(o => o.Items)
                .ThenInclude(i => i.Product)
                .FirstOrDefault(o => o.OrderId == orderId);
        }
    }
}
