export default {
  async fetch(request, env) {
    const { results } = await env.DB.prepare(
      "SELECT * FROM propiedades WHERE activa = 1 ORDER BY destacada DESC"
    ).all();
    
    let html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Gauna Estudio Inmobiliario</title></head><body style="font-family:Arial;max-width:900px;margin:0 auto;padding:20px;background:#f5f5f5;"><h1 style="color:#2c3e50;">Gauna Estudio Inmobiliario</h1><h2 style="color:#7f8c8d;">Navarro, Buenos Aires</h2>`;
    
    if(results.length === 0) { 
      html += `<p style="background:#fff;padding:20px;border-radius:8px;">No hay propiedades cargadas.</p>`; 
    } else {
      results.forEach(p => { 
        html += `<div style="border:1px solid #ddd;padding:20px;margin:15px 0;border-radius:8px;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,0.1);"><h3>${p.titulo} ${p.destacada ? '⭐' : ''}</h3><p><b>${p.operacion.toUpperCase()}</b> - ${p.tipo}</p><p style="font-size:22px;color:#2980b9;font-weight:bold;">${p.moneda} ${p.precio.toLocaleString()}</p><p>${p.dormitorios} dorm | ${p.banos} baños | ${p.superficie} m²</p><p><b>Dirección:</b> ${p.direccion}</p><p>${p.descripcion}</p></div>`; 
      });
    }
    
    html += `<hr style="margin:40px 0;border:none;border-top:1px solid #ddd;"><p style="text-align:center;color:#7f8c8d;">Consultas: administraciongauna@gmail.com</p></body></html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
};
