using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using Blisskiss2.Data;
using Blisskiss2.Models;

namespace Blisskiss2.Controllers
{
    public class AdminController : Controller
    {
        private readonly BlisskissContext _context;

        public AdminController(BlisskissContext context)
        {
            _context = context;
        }

        // GET: Admin
        public IActionResult Index()
        {
            var userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                return RedirectToAction("Login", "User");
            }

            var user = _context.Users.Find(userId);
            if (user == null || !user.IsAdmin)
            {
                return RedirectToAction("Login", "User");
            }

            // ดึงข้อมูลทั้งหมดของสินค้าจากฐานข้อมูล
            var products = _context.Products.ToList();

            // ส่งข้อมูลสินค้าไปยัง View
            return View(products);
        }


        // GET: Admin/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                ViewBag.ErrorMessage = "Product ID is missing.";
                return View("Error"); // แสดงหน้า Error
            }

            var product = await _context.Products
                .FirstOrDefaultAsync(m => m.ProductId == id);
            if (product == null)
            {
                ViewBag.ErrorMessage = "The product you are looking for does not exist.";
                return View("Error"); // แสดงหน้า Error
            }

            return View(product);
        }


        // GET: Admin/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: Admin/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("ProductId,ProductName,Description,Price,Category,Image")] Product product)
        {
            if (ModelState.IsValid)
            {
                if (product.Image != null)
                {
                    // ตรวจสอบนามสกุลไฟล์และประเภท MIME
                    var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
                    var fileExtension = Path.GetExtension(product.Image.FileName).ToLowerInvariant();

                    if (!allowedExtensions.Contains(fileExtension))
                    {
                        ModelState.AddModelError("Image", "Only image files are allowed.");
                        return View(product);
                    }

                    // สร้างโฟลเดอร์หากยังไม่มี
                    var imageFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images");
                    if (!Directory.Exists(imageFolder))
                    {
                        Directory.CreateDirectory(imageFolder);
                    }

                    // ตั้งชื่อไฟล์ใหม่เพื่อป้องกันการชน
                    var fileName = Path.GetFileName(product.Image.FileName);
                    var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images", fileName);

                    // จัดเก็บไฟล์ไปยังโฟลเดอร์
                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await product.Image.CopyToAsync(stream);
                    }

                    // บันทึกเส้นทางของรูปภาพในฐานข้อมูล
                    product.ImagePath = $"/images/{fileName}";
                }


                _context.Add(product);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(product);
        }

        // GET: Admin/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }
            return View(product);
        }

        // POST: Admin/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("ProductId,ProductName,Description,Price,Category,Image")] Product product)
        {
            if (id != product.ProductId)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    if (product.Image != null)
                    {
                        // ลบรูปภาพเก่า
                        var existingProduct = await _context.Products.AsNoTracking().FirstOrDefaultAsync(p => p.ProductId == product.ProductId);
                        if (!string.IsNullOrEmpty(existingProduct?.ImagePath))
                        {
                            var oldFilePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", existingProduct.ImagePath.TrimStart('/'));
                            if (System.IO.File.Exists(oldFilePath))
                            {
                                System.IO.File.Delete(oldFilePath);
                            }
                        }


                    // ตรวจสอบนามสกุลไฟล์และประเภท MIME
                    var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
                        var fileExtension = Path.GetExtension(product.Image.FileName).ToLowerInvariant();

                        if (!allowedExtensions.Contains(fileExtension))
                        {
                            ModelState.AddModelError("Image", "Only image files are allowed.");
                            return View(product);
                        }

                        // สร้างโฟลเดอร์หากยังไม่มี
                        var imageFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images");
                        if (!Directory.Exists(imageFolder))
                        {
                            Directory.CreateDirectory(imageFolder);
                        }

                        // ตั้งชื่อไฟล์และเส้นทางการจัดเก็บไฟล์
                        var fileName = Path.GetFileName(product.Image.FileName);
                        var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/images", fileName);

                        // จัดเก็บไฟล์ไปยังโฟลเดอร์
                        using (var stream = new FileStream(filePath, FileMode.Create))
                        {
                            await product.Image.CopyToAsync(stream);
                        }

                        // บันทึกเส้นทางของรูปภาพในฐานข้อมูล
                        product.ImagePath = $"/images/{fileName}";
                    }


                    _context.Update(product);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!ProductExists(product.ProductId))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(product);
        }

        // GET: Admin/Delete/5
        public async Task<IActionResult> Delete(int? id)
{
    if (id == null)
    {
        ViewBag.ErrorMessage = "Product ID is missing.";
        return View("Error");
    }

    var product = await _context.Products
        .FirstOrDefaultAsync(m => m.ProductId == id);
    if (product == null)
    {
        ViewBag.ErrorMessage = "The product you are trying to delete does not exist.";
        return View("Error");
    }

    return View(product);
}


        // POST: Admin/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product != null)
            {
                _context.Products.Remove(product);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool ProductExists(int id)
        {
            return _context.Products.Any(e => e.ProductId == id);
        }
    }
}
