using Blisskiss2.Models;
using Microsoft.EntityFrameworkCore;

namespace Blisskiss2.Data
{
    public class BlisskissContext : DbContext
    {
        public BlisskissContext(DbContextOptions<BlisskissContext> options)
            : base(options) { }

        public DbSet<Blisskiss2.Models.Product> Products { get; set; }
        public DbSet<Blisskiss2.Models.User> Users { get; set; }
        public DbSet<Blisskiss2.Models.CartItem> CartItems { get; set; }
        public DbSet<Blisskiss2.Models.Order> Orders { get; set; }
        public DbSet<Blisskiss2.Models.ShippingAddress> ShippingAddresses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ความสัมพันธ์ระหว่าง CartItem และ Product
            modelBuilder.Entity<CartItem>()
                .HasOne(c => c.Product)
                .WithMany() // Product ไม่ได้มีการเชื่อมโยงกลับมาที่ CartItem
                .HasForeignKey(c => c.ProductId)
                .OnDelete(DeleteBehavior.Restrict); // ห้ามลบ Product หากมี CartItem เชื่อมโยงอยู่

            // ความสัมพันธ์ระหว่าง CartItem และ User
            modelBuilder.Entity<CartItem>()
                .HasOne(c => c.User)
                .WithMany() // User ไม่มีการเชื่อมโยงกลับไปที่ CartItem
                .HasForeignKey(c => c.UserId)
                .OnDelete(DeleteBehavior.Restrict); // ห้ามลบ User หากมี CartItem เชื่อมโยงอยู่

            // ความสัมพันธ์ระหว่าง Order และ User
            modelBuilder.Entity<Order>()
                .HasOne(o => o.User)
                .WithMany(u => u.Orders) // User มีการเชื่อมโยงกลับไปที่ Order
                .HasForeignKey(o => o.UserId)
                .OnDelete(DeleteBehavior.Cascade); // ลบ Order หาก User ถูกลบ

            // ความสัมพันธ์ระหว่าง Order และ CartItems
            modelBuilder.Entity<Order>()
                .HasMany(o => o.Items)
                .WithOne() // ไม่มีการเชื่อมโยงกลับจาก CartItem ไปที่ Order
                .OnDelete(DeleteBehavior.Cascade);

            // ตั้งค่า Precision สำหรับตัวเลข
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Order>()
                .Property(o => o.TotalAmount)
                .HasColumnType("decimal(18,2)");
        }

    }
}
