using Blisskiss2.Data;
using Blisskiss2.Models;
using Blisskiss2.Services;  // เพิ่มการใช้งาน OrderService
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using System;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using PdfSharpCore.Drawing;
using PdfSharpCore.Pdf;

public class OrderController : Controller
{
    private readonly BlisskissContext _context;
    private readonly OrderService _orderService;

    // เพิ่มการรับ `OrderService` ใน Constructor
    public OrderController(BlisskissContext context, OrderService orderService)
    {
        _context = context;
        _orderService = orderService;
    }

    private bool ProcessOrder()
    {
        // จำลองการสั่งซื้อ เช่นบันทึกข้อมูลในฐานข้อมูล
        // ลองใช้การบันทึกข้อมูลในฐานข้อมูลหรือการเช็คข้อมูล
        // หากสำเร็จให้ return true
        return true;
    }

    private byte[] GenerateReceiptPdf()
{
    // จำลองการสร้างไฟล์ PDF หรือสร้างไฟล์ PDF จริง
    // ในที่นี้ส่งคืนข้อมูลเป็น byte array

    // ตัวอย่างง่าย ๆ ที่ส่งคืนไฟล์ PDF เปล่า ๆ
    return System.Text.Encoding.UTF8.GetBytes("ใบเสร็จคำสั่งซื้อ");
}



    //[HttpPost]
    //public IActionResult PlaceOrder(string ShippingAddress, string ShippingMethod, string PaymentMethod)
    //{
    //    // พิมพ์ข้อมูลการสั่งซื้อใน Console เพื่อดูข้อมูลขณะสั่งซื้อ
    //    Console.WriteLine($"Order placed with Shipping: {ShippingMethod}, Payment: {PaymentMethod}");

    //    // ตรวจสอบว่าผู้ใช้เข้าสู่ระบบหรือไม่
    //    int? userId = HttpContext.Session.GetInt32("UserId");
    //    if (userId == null)
    //    {
    //        TempData["Error"] = "Please log in to place an order.";
    //        return RedirectToAction("Login", "User");
    //    }

    //    // ดึงรายการในตะกร้าสินค้าตาม userId จากฐานข้อมูล
    //    var cartItems = _context.CartItems
    //        .Where(ci => ci.UserId == userId)
    //        .ToList();

    //    // ตรวจสอบว่าตะกร้าไม่ว่างเปล่า
    //    if (!cartItems.Any())
    //    {
    //        TempData["Error"] = "Your cart is empty.";
    //        return RedirectToAction("Index", "Product");
    //    }

    //    // คำนวณยอดรวมของคำสั่งซื้อ
    //    var totalAmount = cartItems.Sum(ci => ci.Quantity * ci.Product.Price);
    //    if (ShippingMethod == "Express") totalAmount += 30;
    //    if (ShippingMethod == "Premium") totalAmount += 70;

    //    // สร้างออเดอร์ใหม่และเพิ่มข้อมูลในฐานข้อมูล
    //    var order = new Order
    //    {
    //        UserId = userId.Value,
    //        OrderDate = DateTime.Now,
    //        TotalAmount = totalAmount,
    //        ShippingMethod = ShippingMethod,
    //        PaymentMethod = PaymentMethod,
    //        Items = cartItems
    //    };

    //    _context.Orders.Add(order);
    //    _context.SaveChanges();

    //    // ลบรายการสินค้าจากตะกร้าหลังจากสั่งซื้อสำเร็จ
    //    _context.CartItems.RemoveRange(cartItems);
    //    _context.SaveChanges();

    //    TempData["Success"] = "Your order has been placed successfully!";

    //    // ตรวจสอบว่าการสั่งซื้อสำเร็จหรือไม่
    //    bool isOrderPlaced = ProcessOrder();

    //    if (isOrderPlaced)
    //    {
    //        // ถ้าสำเร็จ เปลี่ยนเส้นทางไปหน้า Success
    //        return RedirectToAction("Success", "Cart");
    //    }

    //    // ถ้าไม่สำเร็จ เปลี่ยนเส้นทางกลับไปหน้า Index ของตะกร้า
    //    return RedirectToAction("Index", "Cart");
    //}

    [HttpPost]
    public IActionResult PlaceOrder(string ShippingAddress, string ShippingMethod, string PaymentMethod)
    {
        int? userId = HttpContext.Session.GetInt32("UserId");
        if (userId == null)
        {
            TempData["Error"] = "Please log in to place an order.";
            return RedirectToAction("Login", "User");
        }

        var cartItems = _context.CartItems
            .Where(ci => ci.UserId == userId)
            .ToList();

        if (!cartItems.Any())
        {
            TempData["Error"] = "Your cart is empty.";
            return RedirectToAction("Index", "Product");
        }

        var totalAmount = cartItems.Sum(ci => ci.Quantity * ci.Product.Price);
        if (ShippingMethod == "Express") totalAmount += 30;
        if (ShippingMethod == "Premium") totalAmount += 70;

        var order = new Order
        {
            UserId = userId.Value,
            OrderDate = DateTime.Now,
            TotalAmount = totalAmount,
            ShippingMethod = ShippingMethod,
            PaymentMethod = PaymentMethod,
            Items = cartItems
        };

        _context.Orders.Add(order);
        _context.SaveChanges();

        // Remove cart items after the order
        _context.CartItems.RemoveRange(cartItems);
        _context.SaveChanges();

        TempData["Success"] = "Your order has been placed successfully!";

        return RedirectToAction("Success", new { orderId = order.OrderId });
    }
    ///////////////////////////////////////////////////////////////////////

    public IActionResult OrderSummary(int orderId)
    {
        var order = _orderService.GetOrderById(orderId);

        if (order == null)
        {
            TempData["Error"] = "Order not found.";
            return RedirectToAction("Index", "Product");
        }

        return View(order);
    }

    public IActionResult GenerateReceipt(int orderId)
    {
        var order = _orderService.GetOrderById(orderId);

        if (order == null)
        {
            TempData["Error"] = "Order not found.";
            return RedirectToAction("Index", "Product");
        }

        // สร้างไฟล์ PDF
        var pdf = new PdfDocument();
        var page = pdf.AddPage();
        var gfx = XGraphics.FromPdfPage(page);
        var font = new XFont("Arial", 12);

        // ตั้งค่าตำแหน่งการพิมพ์
        double x = 20;
        double y = 20;

        // พิมพ์หัวข้อใบเสร็จ
        gfx.DrawString("ใบเสร็จ", font, XBrushes.Black, x, y);
        y += 20;

        // พิมพ์เลขที่ใบเสร็จ
        gfx.DrawString($"เลขที่ใบเสร็จ: {order.OrderId}", font, XBrushes.Black, x, y);
        y += 20;

        // พิมพ์เวลาที่ทำการสั่งซื้อ
        gfx.DrawString($"วันที่สั่งซื้อ: {order.OrderDate.ToString("dd/MM/yyyy HH:mm:ss")}", font, XBrushes.Black, x, y);
        y += 20;

        // พิมพ์ที่อยู่จัดส่ง
        gfx.DrawString($"ที่อยู่จัดส่ง: {order.ShippingMethod}", font, XBrushes.Black, x, y);  // ใช้ ShippingMethod แทนที่อยู่
        y += 20;

        // พิมพ์รายการที่สั่งซื้อ
        gfx.DrawString("รายการสินค้าที่สั่งซื้อ:", font, XBrushes.Black, x, y);
        y += 20;

        foreach (var item in order.Items)
        {
            gfx.DrawString($"รหัสสินค้า: {item.Product.ProductId}, ชื่อสินค้า: {item.Product.ProductName}, จำนวน: {item.Quantity}, ราคาต่อหน่วย: {item.Product.Price:C}, ราคารวม: {(item.Quantity * item.Product.Price):C}", font, XBrushes.Black, x, y);
            y += 20;
        }

        // พิมพ์ยอดรวมสุทธิ
        gfx.DrawString($"ยอดรวมสุทธิ: {order.TotalAmount:C}", font, XBrushes.Black, x, y);

        // สร้างไฟล์ PDF
        using (var stream = new MemoryStream())
        {
            pdf.Save(stream, false);
            return File(stream.ToArray(), "application/pdf", "ใบเสร็จ_" + order.OrderId + ".pdf");
        }
    }

    [HttpPost]
    public IActionResult DownloadReceipt(int orderId)
    {
        // ดึงข้อมูล Order และ Items ที่เกี่ยวข้องจากฐานข้อมูล
        var order = _context.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .FirstOrDefault(o => o.OrderId == orderId);

        if (order == null)
        {
            TempData["Error"] = "Order not found.";
            return RedirectToAction("Index", "Home");
        }

        // สร้าง PDF Document
        var document = new PdfSharpCore.Pdf.PdfDocument();
        var page = document.AddPage();
        var gfx = PdfSharpCore.Drawing.XGraphics.FromPdfPage(page);
        var font = new PdfSharpCore.Drawing.XFont("Arial", 12, PdfSharpCore.Drawing.XFontStyle.Regular);

        // หัวข้อใบเสร็จ
        gfx.DrawString("Receipt", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(200, 40));

        // รายละเอียดคำสั่งซื้อ
        gfx.DrawString($"Receipt No: {order.OrderId}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, 80));
        gfx.DrawString($"Order Date: {order.OrderDate:dd/MM/yyyy HH:mm:ss}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, 100));
        gfx.DrawString($"Shipping Address: {order.ShippingAddress}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, 120));
        gfx.DrawString($"Shipping Method: {order.ShippingMethod}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, 140));
        gfx.DrawString($"Payment Method: {order.PaymentMethod}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, 160));

        // รายการสินค้า
        int yPosition = 180;
        foreach (var item in order.Items)
        {
            gfx.DrawString($"Product: {item.Product.ProductName}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, yPosition));
            gfx.DrawString($"Quantity: {item.Quantity}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(200, yPosition));
            gfx.DrawString($"Price: ฿{item.Product.Price}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(300, yPosition));
            gfx.DrawString($"Total: ฿{item.Quantity * item.Product.Price}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(400, yPosition));
            yPosition += 20;
        }

        // รวมยอดทั้งหมด
        gfx.DrawString($"Total Amount: ฿{order.TotalAmount}", font, PdfSharpCore.Drawing.XBrushes.Black, new PdfSharpCore.Drawing.XPoint(40, yPosition + 20));

        // บันทึก PDF ลงใน MemoryStream
        using (var stream = new MemoryStream())
        {
            document.Save(stream);
            byte[] pdfBytes = stream.ToArray();
            return File(pdfBytes, "application/pdf", $"Receipt_Order_{orderId}.pdf");
        }
    }


    //public IActionResult Success()
    //{
    //    // ดึงข้อมูลใบสั่งซื้อเพื่อสร้าง PDF
    //    var receipt = GenerateReceiptPdf(); 

    //    // ส่งคืนไฟล์ PDF
    //    return File(receipt, "application/pdf", "Receipt.pdf");
    //}

    //[Route("Order/Success/{orderId}")]
    //public IActionResult Success(int orderId)
    //{
    //    var order = _orderService.GetOrderById(orderId);

    //    if (order == null)
    //    {
    //        TempData["Error"] = "Order not found.";
    //        return RedirectToAction("Index", "Home");
    //    }

    //    return View(order);
    //}

    // Generate receipt for the order
    public IActionResult Success(int orderId)
    {
        var order = _orderService.GetOrderById(orderId);

        if (order == null)
        {
            TempData["Error"] = "Order not found.";
            return RedirectToAction("Index", "Home");
        }

        // Generate PDF receipt
        var pdf = new PdfDocument();
        var page = pdf.AddPage();
        var gfx = XGraphics.FromPdfPage(page);
        var font = new XFont("Arial", 12);

        double x = 20, y = 20;

        gfx.DrawString("Receipt", font, XBrushes.Black, x, y);
        y += 20;
        gfx.DrawString($"Order ID: {order.OrderId}", font, XBrushes.Black, x, y);
        y += 20;
        gfx.DrawString($"Order Date: {order.OrderDate:dd/MM/yyyy HH:mm:ss}", font, XBrushes.Black, x, y);
        y += 20;
        gfx.DrawString($"Shipping Address: {order.ShippingMethod}", font, XBrushes.Black, x, y);
        y += 20;

        gfx.DrawString("Items:", font, XBrushes.Black, x, y);
        y += 20;

        foreach (var item in order.Items)
        {
            gfx.DrawString($"Product: {item.Product.ProductName} - {item.Quantity} x {item.Product.Price:C}", font, XBrushes.Black, x, y);
            y += 20;
        }

        gfx.DrawString($"Total Amount: {order.TotalAmount:C}", font, XBrushes.Black, x, y);

        using (var stream = new MemoryStream())
        {
            pdf.Save(stream, false);
            return File(stream.ToArray(), "application/pdf", "receipt.pdf");
        }
    }
}
