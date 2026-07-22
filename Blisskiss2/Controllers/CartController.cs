using Blisskiss2.Data;
using Blisskiss2.Models;
using Blisskiss2.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Http;
using System;
using System.Linq;
using PdfSharpCore.Drawing;
using PdfSharpCore.Pdf;


namespace Blisskiss2.Controllers
{
    public class CartController : Controller
    {
        private readonly BlisskissContext _context; 
        private readonly OrderService _orderService;

        public CartController(BlisskissContext context, OrderService orderService)
        {
            _context = context;
            _orderService = orderService;
        }

        public IActionResult Index()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to view your cart.";
                return RedirectToAction("Login", "User");
            }

            // แสดงเฉพาะสินค้าที่อยู่ในตะกร้าของผู้ใช้นั้นๆ
            var cartItems = _context.CartItems
                .Where(c => c.UserId == userId)
                .Include(c => c.Product)
                .ToList();

            return View(cartItems);
        }

        public IActionResult Add(int productId, int quantity)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to add items to your cart.";
                return RedirectToAction("Login", "User");
            }

            var product = _context.Products.FirstOrDefault(p => p.ProductId == productId);
            if (product == null)
            {
                TempData["Error"] = "Product not found.";
                return RedirectToAction("Index", "Product");
            }

            var cartItem = _context.CartItems.FirstOrDefault(c => c.ProductId == productId && c.UserId == userId);
            if (cartItem != null)
            {
                cartItem.Quantity += quantity;
            }
            else
            {
                cartItem = new CartItem
                {
                    ProductId = productId,
                    Quantity = quantity,
                    UserId = userId.Value,
                    Product = product
                };
                _context.CartItems.Add(cartItem);
            }

            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        public IActionResult Remove(int id)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to remove items from your cart.";
                return RedirectToAction("Login", "User");
            }

            var cartItem = _context.CartItems.FirstOrDefault(c => c.CartItemId == id && c.UserId == userId);
            if (cartItem != null)
            {
                // ลดจำนวนสินค้าในตะกร้า
                if (cartItem.Quantity > 1)
                {
                    cartItem.Quantity--;
                }
                else
                {
                    // ถ้าจำนวนสินค้าเหลือ 1 จะทำการลบรายการ
                    _context.CartItems.Remove(cartItem);
                }

                _context.SaveChanges();
            }
            else
            {
                TempData["Error"] = "Item not found in your cart.";
            }

            return RedirectToAction("Index");
        }



        public IActionResult AddToCart(int productId, int quantity)
        {
            // ตรวจสอบว่า ProductId มีอยู่ในฐานข้อมูล
            var product = _context.Products.FirstOrDefault(p => p.ProductId == productId);
            if (product == null)
            {
                TempData["Error"] = "The selected product does not exist.";
                return RedirectToAction("Index", "Product");
            }

            // ดึงข้อมูล User (สมมติว่า UserId มาจาก Session หรือ Authentication)
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to add items to your cart.";
                return RedirectToAction("Login", "User");
            }

            var user = _context.Users.FirstOrDefault(u => u.UserId == userId);
            if (user == null)
            {
                TempData["Error"] = "User not found.";
                return RedirectToAction("Index", "Home");
            }

            // ค้นหา CartItem ที่มีอยู่แล้ว
            var cartItem = _context.CartItems
                .FirstOrDefault(c => c.ProductId == productId && c.UserId == userId);

            if (cartItem != null)
            {
                cartItem.Quantity += quantity;
            }
            else
            {
                cartItem = new CartItem
                {
                    ProductId = productId,
                    Quantity = quantity,
                    UserId = (int)userId,
                    Product = product,
                    User = user
                };
                _context.CartItems.Add(cartItem);
            }

            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        [HttpPost]
        public IActionResult ProcessPayment(PaymentViewModel model)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to proceed with the payment.";
                return RedirectToAction("Login", "User");
            }

            // คำนวณยอดรวม
            var cartItems = _context.CartItems
                .Where(c => c.UserId == userId)
                .Include(c => c.Product)
                .ToList();
            var totalAmount = cartItems.Sum(c => c.Quantity * c.Product.Price);

            // สร้าง Order ใหม่
            var order = new Order
            {
                UserId = userId.Value,
                TotalAmount = totalAmount,
                OrderDate = DateTime.Now,
                ShippingAddress = model.ShippingAddress,
                ShippingMethod = model.ShippingMethod,
                PaymentMethod = model.PaymentMethod,
                OItems = cartItems.Select(c => new OrderItem
                {
                    ProductId = c.ProductId,
                    Quantity = c.Quantity,
                    Price = c.Product.Price
                }).ToList()
            };

            _context.Orders.Add(order);
            _context.SaveChanges();

            // ลบ CartItems หลังจากการสั่งซื้อ
            _context.CartItems.RemoveRange(cartItems);
            _context.SaveChanges();

            // ส่งไปหน้า Success พร้อม orderId
            return RedirectToAction("Success", "Cart", new { orderId = order.OrderId });
        }


        public IActionResult Checkout()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to proceed with the payment.";
                return RedirectToAction("Login", "User");
            }

            var cartItems = _context.CartItems
                .Where(c => c.UserId == userId)
                .Include(c => c.Product)
                .ToList();

            // คำนวณยอดรวม
            var totalAmount = cartItems.Sum(c => c.Quantity * c.Product.Price);

            var model = new PaymentViewModel
            {
                CartItems = cartItems,
                TotalAmount = totalAmount
            };

            return View(model); // ส่งข้อมูลไปยัง View สำหรับ Checkout
        }

        public IActionResult DownloadReceipt(int orderId)
        {
            var order = _context.Orders
                .Include(o => o.OItems) // ใช้ OItems แทน Items
                .ThenInclude(i => i.Product)
                .FirstOrDefault(o => o.OrderId == orderId);

            if (order == null)
            {
                TempData["Error"] = "Order not found.";
                return RedirectToAction("Index", "Home");
            }

            var document = new PdfSharpCore.Pdf.PdfDocument();
            var page = document.AddPage();
            var gfx = PdfSharpCore.Drawing.XGraphics.FromPdfPage(page);
            var font = new PdfSharpCore.Drawing.XFont("Arial", 12);

            double x = 40, y = 40;
            gfx.DrawString("Receipt", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));

            y += 20;
            gfx.DrawString($"Order ID: {order.OrderId}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));
            y += 20;
            gfx.DrawString($"Order Date: {order.OrderDate:dd/MM/yyyy HH:mm:ss}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));

            y += 20;
            gfx.DrawString("Items:", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));
            y += 20;

            foreach (var item in order.OItems) // ใช้ OItems แทน Items
            {
                gfx.DrawString($"Product: {item.Product.ProductName}, Quantity: {item.Quantity}, Price: ฿{item.Price}, Total: ฿{item.Quantity * item.Price}",
                    font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));
                y += 20;
            }

            y += 20;
            gfx.DrawString($"Total Amount: ฿{order.TotalAmount}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(x, y));

            using (var stream = new MemoryStream())
            {
                document.Save(stream);
                return File(stream.ToArray(), "application/pdf", $"Receipt_{order.OrderId}.pdf");
            }
        }

        public IActionResult Success(int orderId)
        {
            var order = _context.Orders
                .Include(o => o.OItems)  // โหลดข้อมูลรายการสินค้าที่อยู่ในคำสั่งซื้อ
                .ThenInclude(i => i.Product)
                .FirstOrDefault(o => o.OrderId == orderId);

            if (order == null)
            {
                TempData["Error"] = "Order not found.";
                return RedirectToAction("Index", "Home");
            }

            return View(order); // ส่งข้อมูลคำสั่งซื้อไปยัง View
        }

        [HttpPost]
        public IActionResult ConfirmAndRedirect()
        {
            return RedirectToAction("Index", "Home"); // เปลี่ยนเส้นทางไปหน้า Home
        }

    }

}
