using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();

using (var scope = app.Services.CreateScope())
{
    var ctx = scope.ServiceProvider.GetRequiredService<AppDataContext>();
    ctx.Database.EnsureCreated();
}

app.MapGet("/", () => "Leonardo Teles");

app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    chamado.Id = 0;
    chamado.CriadoEm = DateTime.Now;
    chamado.Status = "Aberto";
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    var chamado = ctx.Chamados.Find(id);
    if (chamado is null) return Results.NotFound();

    if (chamado.Status == "Aberto")
        chamado.Status = "Em atendimento";
    else if (chamado.Status == "Em atendimento")
        chamado.Status = "Resolvido";

    ctx.SaveChanges();
    return Results.Ok(chamado);
});

app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Chamados.Where(c => c.Status == "Aberto" || c.Status == "Em atendimento").ToList());
});

app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Chamados.Where(c => c.Status == "Resolvido").ToList());   
});

app.Run();
