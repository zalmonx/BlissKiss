using Blisskiss2.Data;
using Blisskiss2.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Security.Cryptography;
using System.Text;

namespace Blisskiss2.Controllers
{

    public class UserController : Controller
    {
        private readonly BlisskissContext _context;

        public UserController(BlisskissContext context)
        {
            _context = context;
        }
        
        public IActionResult Login()
        {
            return View(new User());
        }

        [HttpPost]
        public IActionResult Login(string email, string password)
        {
            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
            {
                ModelState.AddModelError("", "Email and Password are required.");
                return View();
            }

            var user = _context.Users.FirstOrDefault(u => u.Email == email);

            if (user == null)
            {
                ModelState.AddModelError("", "Invalid email or password.");
                return View();
            }

            if (!VerifyPasswordHash(password, user.PasswordHash))
            {
                ModelState.AddModelError("", "Invalid email or password.");
                return View();
            }

            // บันทึกข้อมูลผู้ใช้ใน Session
            HttpContext.Session.SetInt32("UserId", user.UserId);
            HttpContext.Session.SetString("UserRole", user.IsAdmin ? "Admin" : "User");

            // ตรวจสอบสิทธิ์และเปลี่ยนเส้นทาง
            if (user.IsAdmin)
            {
                return RedirectToAction("Index", "Admin");
            }

            return RedirectToAction("Index", "Product");
        }


        public IActionResult Register() => View();

        [HttpPost]
        public IActionResult Register(User user)
        {
            if (ModelState.IsValid)
            {
                // ตรวจสอบและแสดงข้อผิดพลาดใน Console (สำหรับ Debugging)
                var errors = ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage);
                foreach (var error in errors)
                {
                    Console.WriteLine(error);
                }

                // ตรวจสอบว่า PasswordHash และ PasswordConfirmation ตรงกันหรือไม่
                if (user.PasswordHash != user.PasswordConfirmation)
                {
                    ModelState.AddModelError("PasswordConfirmation", "Password and confirmation do not match.");
                    return View(user);
                }

                // ตรวจสอบว่า PasswordHash ไม่ว่างเปล่าหรือไม่
                if (string.IsNullOrEmpty(user.PasswordHash))
                {
                    ModelState.AddModelError("PasswordHash", "Password is required.");
                    return View(user);
                }

                // ตรวจสอบว่ามีอีเมลนี้ในระบบหรือยัง
                if (_context.Users.Any(u => u.Email == user.Email))
                {
                    ModelState.AddModelError("Email", "This email is already registered.");
                    return View(user);
                }

                // สร้าง hash ของรหัสผ่านและบันทึกข้อมูลผู้ใช้
                try
                {
                    user.PasswordHash = GeneratePasswordHash(user.PasswordHash);
                    _context.Users.Add(user); // เพิ่มผู้ใช้ใหม่ในฐานข้อมูล
                    _context.SaveChanges();   // บันทึกการเปลี่ยนแปลงลงในฐานข้อมูล
                }
                catch (Exception ex)
                {
                    ModelState.AddModelError("", $"An error occurred while saving data: {ex.Message}");
                    return View(user);
                }

                // บันทึกข้อมูลผู้ใช้ใน Session
                HttpContext.Session.SetInt32("UserId", user.UserId);
                HttpContext.Session.SetString("UserRole", user.IsAdmin ? "Admin" : "User");

                // เปลี่ยนเส้นทางไปยังหน้า Product
                return RedirectToAction("Index", "Product");
            }

            // ถ้า ModelState ไม่ valid ให้กลับไปที่หน้า Register พร้อมข้อความ Error
            return View(user);
        }




        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login");
        }

        // สร้างฟังก์ชันสำหรับแปลงรหัสผ่านเป็น Hash
        private string GeneratePasswordHash(string password)
        {
            if (string.IsNullOrEmpty(password))
            {
                throw new ArgumentNullException(nameof(password), "Password cannot be null or empty.");
            }

            using var sha256 = SHA256.Create();
            var bytes = Encoding.UTF8.GetBytes(password);
            var hash = sha256.ComputeHash(bytes);
            return Convert.ToBase64String(hash);
        }


        // ฟังก์ชันตรวจสอบรหัสผ่าน
        private bool VerifyPasswordHash(string password, string storedHash)
        {
            var hash = GeneratePasswordHash(password);
            return hash == storedHash;
        }

        // แสดงข้อมูลโปรไฟล์
        public IActionResult Profile()
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to view your profile.";
                return RedirectToAction("Login", "User");
            }

            var user = _context.Users.FirstOrDefault(u => u.UserId == userId);
            if (user == null)
            {
                TempData["Error"] = "User not found.";
                return RedirectToAction("Index", "Home");
            }

            return View(user); // ส่งข้อมูลผู้ใช้ไปยัง View
        }

        // อัปโหลดรูปโปรไฟล์
        [HttpPost]
        public IActionResult UploadProfilePicture(IFormFile profilePic)
        {
            int? userId = HttpContext.Session.GetInt32("UserId");
            if (userId == null)
            {
                TempData["Error"] = "Please log in to upload a profile picture.";
                return RedirectToAction("Login", "User");
            }

            var user = _context.Users.FirstOrDefault(u => u.UserId == userId);
            if (user == null)
            {
                TempData["Error"] = "User not found.";
                return RedirectToAction("Index", "Home");
            }

            if (profilePic != null && profilePic.Length > 0)
            {
                // บันทึกรูปภาพในโฟลเดอร์ "wwwroot/images"
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                var filePath = Path.Combine(uploadsFolder, profilePic.FileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    profilePic.CopyTo(stream);
                }

                user.ProfilePicturePath = "images/" + profilePic.FileName;
                _context.SaveChanges();
            }

            return RedirectToAction("Profile"); // กลับไปที่หน้าโปรไฟล์
        }
    }
}
