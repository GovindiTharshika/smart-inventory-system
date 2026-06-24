using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;

namespace InventoryApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InvoicesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public InvoicesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // 1. පරණ සේරම බිල්පත් බලන්න (GET api/invoices)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Invoice>>> GetInvoices()
        {
            return await _context.Invoices.Include(i => i.InvoiceItems).ToListAsync();
        }

        // 2. අලුත් බිලක් දාන්න සහ Stock එක අඩු කරන්න (POST api/invoices)
        [HttpPost]
        public async Task<IActionResult> CreateInvoice(Invoice invoice)
        {
            // Database එකේ Transactions පාවිච්චි කරමු (වැඩේ අතරමැදදී Error එකක් ආවොත් සේරම Rollback වෙන්න)
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                invoice.CreatedAt = DateTime.UtcNow;
                _context.Invoices.Add(invoice);

                // හැම Invoice Item එකක්ම ලූප් කරලා Stock එක අඩු කරමු
                foreach (var item in invoice.InvoiceItems)
                {
                    var product = await _context.Products.FindAsync(item.ProductId);
                    if (product == null)
                    {
                        return BadRequest($"Product with ID {item.ProductId} not found.");
                    }

                    if (product.StockQuantity < item.Quantity)
                    {
                        return BadRequest($"{product.Name} වල බඩු මදි! දැනට තියෙන්නේ: {product.StockQuantity}");
                    }

                    // Stock එක අඩු කිරීම
                    product.StockQuantity -= item.Quantity;
                }

                await _context.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(invoice);
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}