using Blisskiss2.Data;
using Blisskiss2.Models;
using Microsoft.AspNetCore.Mvc;

namespace Blisskiss2.Controllers
{
    public class ProductController : Controller
    {
        private readonly BlisskissContext _context;

        public ProductController(BlisskissContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            // ดึง UserId จาก Session
            var userId = HttpContext.Session.GetInt32("UserId");

            if (userId != null)
            {
                // ดึงข้อมูล User จากฐานข้อมูล
                var user = _context.Users.FirstOrDefault(u => u.UserId == userId);
                if (user != null)
                {
                    // ส่งข้อมูลผู้ใช้ไปที่ View
                    ViewBag.UserName = user.Name;
                }
            }

            // ดึงรายการ Product ทั้งหมด
            var products = _context.Products.ToList();
            return View(products);
        }

        public IActionResult Details(int id)
        {
            var product = _context.Products.FirstOrDefault(p => p.ProductId == id);
            if (product == null) return NotFound();

            return View(product);
        }

        public IActionResult Add()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Add(Product product)
        {
            if (ModelState.IsValid)
            {
                _context.Products.Add(product);
                _context.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(product);
        }

        public IActionResult Edit(int id)
        {
            var product = _context.Products.FirstOrDefault(p => p.ProductId == id);
            if (product == null) return NotFound();

            return View(product);
        }

        [HttpPost]
        public IActionResult Edit(Product product)
        {
            if (ModelState.IsValid)
            {
                _context.Products.Update(product);
                _context.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(product);
        }

        public IActionResult Delete(int id)
        {
            var product = _context.Products.FirstOrDefault(p => p.ProductId == id);
            if (product == null) return NotFound();

            _context.Products.Remove(product);
            _context.SaveChanges();
            return RedirectToAction("Index");
        }

        public IActionResult Search(string query, float? minPrice, float? maxPrice)
        {
            var products = _context.Products.AsQueryable();

            if (!string.IsNullOrEmpty(query))
            {
                products = products.Where(p => p.ProductName.Contains(query) || p.Description.Contains(query));
            }

            if (minPrice.HasValue)
            {
                products = products.Where(p => p.Price >= minPrice.Value);
            }

            if (maxPrice.HasValue)
            {
                products = products.Where(p => p.Price <= maxPrice.Value);
            }

            return View("Index", products.ToList());
        }


        [HttpPost]
        public IActionResult AddToCart(int productId, int quantity)
        {
            // รับ UserId จาก Session
            var userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                return RedirectToAction("Login", "User");
            }

            // ค้นหาสินค้าที่จะเพิ่ม
            var product = _context.Products.FirstOrDefault(p => p.ProductId == productId);
            if (product == null)
            {
                return NotFound("Product not found.");
            }

            // ค้นหา CartItem ที่มีอยู่แล้วสำหรับ User นี้
            var cartItem = _context.CartItems.FirstOrDefault(c => c.ProductId == productId && c.UserId == userId.Value);

            if (cartItem != null)
            {
                // เพิ่มจำนวนสินค้าในตะกร้า
                cartItem.Quantity += quantity;
            }
            else
            {
                // เพิ่มสินค้าใหม่ลงตะกร้า
                cartItem = new CartItem
                {
                    ProductId = productId,
                    Quantity = quantity,
                    UserId = userId.Value // ใช้ UserId จาก Session
                };
                _context.CartItems.Add(cartItem);
            }

            _context.SaveChanges();

            return RedirectToAction("Index", "Cart");
        }



    }

}
