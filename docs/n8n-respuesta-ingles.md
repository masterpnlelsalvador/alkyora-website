# Respuesta automática en inglés (n8n)

Para el nodo **"Autorespuesta EN"** del flujo `alkyora-contact-form` en n8n. Cambia el asunto y el mensaje por estos y guarda el flujo. No toques el nodo en español.

Por qué: el texto de ahora ofrece agendar en cal.com y escribir por WhatsApp. El sitio en inglés ya no tiene WhatsApp, y el diagnóstico se hace por correo con instrucciones.

## Asunto

```
I got your request — Alkyora
```

## Mensaje

Pégalo tal cual en el campo "Message", con el `=` del principio incluido.

```
=Hi {{ $json.name.split(' ')[0] }},

Thanks for reaching out. I got your request for a free diagnosis.

What happens next: I'll read what you sent and reply by email within 24 business hours with instructions for your case. It's free, and there's no commitment.

If you want to add anything, just reply to this email.

--
This email went out automatically the moment you sent the form. It's the same kind of system I build for my clients.

Diego Rivas
Alkyora
alkyora.com
```

## Datos que el sitio necesita en Vercel

- `N8N_CONTACT_WEBHOOK_URL`: la dirección de producción del webhook (Production URL del nodo Webhook).
- `N8N_CONTACT_WEBHOOK_HEADER_NAME`: el "Name" de la credencial "Header Auth account 2" en n8n.
- `N8N_CONTACT_WEBHOOK_HEADER_VALUE`: el "Value" de esa misma credencial. Solo en Vercel, nunca en el código.

Después de publicar, manda una prueba desde alkyora.com/contact y revisa tres cosas: que aparezca la fila en "Alkyora Leads", que te llegue el aviso a ti y que la respuesta automática llegue en inglés.
