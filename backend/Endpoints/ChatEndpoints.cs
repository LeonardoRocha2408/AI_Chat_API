using ChatBot.Methods;
using DTOs;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
namespace ChatBot.Endpoints
{
    public class ChatEndpoints : InterfaceEndpoints
    {
        public void MapEndpoints(WebApplication app)
        {
            app.MapPost("/chat", async ([FromBody] ChatRequest request, HttpContext context, GeminiService gemini) =>
            {
                string? userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (!Guid.TryParse(userId, out Guid Id))
                {
                    return Results.BadRequest("ClaimType.NameIdentifier is null here");
                }

                var response = await gemini.SendMessage(request, Id);
                return Results.Ok(response);
            })
                .RequireAuthorization()
                .RequireRateLimiting("RateLimiterPolicy");
        }
    }
}
