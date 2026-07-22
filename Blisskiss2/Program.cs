using Blisskiss2.Data;
using Blisskiss2.Services; // เพิ่มการใช้งาน OrderService
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

// Configure Database Context
builder.Services.AddDbContext<BlisskissContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Blisskiss2ConnectionString")));

// Register OrderService for dependency injection
builder.Services.AddScoped<OrderService>();

// Configure Session
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(60); // Set session timeout
    options.Cookie.HttpOnly = true; // Enhance security by restricting client-side script access
    options.Cookie.IsEssential = true; // Mark session cookie as essential
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage(); // Show detailed error page in development
}
else
{
    app.UseExceptionHandler("/Home/Error"); // Redirect to error page in production
    app.UseHsts(); // Enforce HTTPS for production
}

// Middleware pipeline
app.UseHttpsRedirection(); // Redirect HTTP to HTTPS
app.UseStaticFiles(); // Serve static files like CSS, JS, etc.

app.UseRouting(); // Enable routing

app.UseSession(); // Enable session middleware
app.UseAuthorization(); // Enable authorization middleware

// Configure default route
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
