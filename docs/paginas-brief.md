# Las demás páginas de alkyora.com: qué pasa con cada una

> Para aprobar con Diego. Regla: todo el sitio vende lo mismo que el home y tiene una sola acción,
> "Book a free diagnosis". Diseño claro, igual que el home. Nada inventado.

| Página | Hoy | Propuesta |
|---|---|---|
| `/services` | Vende la oferta vieja (AI System Review, Guardrails), con 3 botones distintos | **Se rehace.** SmartWeb, Automations, Sistema completo y Monitoreo, cada uno con su detalle completo (para quién es, qué incluye, qué no, precio), y los 8 puntos. Una sola acción |
| `/services/smartweb-build`, `/services/ai-system-review`, `/services/automation-guardrails` | Tres páginas de detalle de la oferta vieja | **Se redirigen** (redirección permanente, para no perder lo que Google ya conoce) a la sección de cada pieza en `/services` |
| `/contact` | Oscura, "Let's review what you are building" | **Se rehace en claro.** "Book a free diagnosis", los 3 pasos y el mismo formulario |
| `/about` | Oscura, botón "Request a Review" | **En claro**, con el mismo texto de la Fase 2. Botón: la acción única. **[PREGUNTA]** la línea de certificación |
| `/free-mini-review` | Otra oferta gratis, con su propio formulario | **[PREGUNTA]** Recomiendo que el diagnóstico gratis la reemplace: la página redirige al formulario del diagnóstico |
| `/resources/ai-automation-security-checklist` | Pide correo para bajar el PDF | **[PREGUNTA]** Recomiendo dejarla, en claro, pero sin enlazarla desde el home (sirve para anuncios o contenido) |
| `/resources` | 4 tarjetas, 3 llevan a la misma página (artículos que no existen) | **Se quitan** las 3 falsas. Queda solo la checklist, o la página se redirige si la checklist se va |
| `/tools/ai-system-risk-scanner` | El escáner viejo | **Se redirige** a la guía "Which one do I need?" del home. El componente viejo se borra |
| `/pricing`, `/case-studies` | Páginas vacías ("Future…") | **Se redirigen** a los precios y a los ejemplos del home |
| `/security-lab` | Página vacía | **Se redirige** al home |
| `/privacy`, `/terms` | Oscuras | **En claro.** El texto no cambia, salvo lo que hable de formularios que se quiten |
| Página "no encontrada" | Oscura | **En claro**, con la acción |

Al final todo el sitio queda claro, así que se borran los estilos oscuros viejos (`aurora-bg`, `glass-border`,
morado) y los componentes que ya nadie use.

## Respuestas de Diego (2026-12-29)
- Free Mini Review: la reemplaza el diagnóstico gratis (redirige al formulario; se quitan su formulario y su ruta).
- Checklist: se queda, en claro, sin enlazarla desde el home.
- Certificación en About: se quita la línea hasta tener el dato real.
