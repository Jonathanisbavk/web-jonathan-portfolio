# Cómo publicar un artículo

1. Crea un archivo en `content/blog/`. Su nombre es la dirección:
   `mi-tema.md` → `jonathangutierrez.com/blog/mi-tema`. Minúsculas, sin tildes ni
   espacios, y con las palabras que la gente buscaría.
2. Empieza con esta ficha:

   ```
   ---
   titulo: El título, con la frase que la gente busca
   descripcion: Qué va a encontrar, en 150 caracteres. Es lo que se lee en Google.
   fecha: 2027-01-15
   categoria: Para empezar
   whatsapp: quiero una web para mi restaurante
   ---
   ```

   - `whatsapp` completa el mensaje del botón: *Leí tu artículo "…" y quiero una web para mi restaurante.*
   - `actualizado: 2027-03-01` si lo corriges a fondo más adelante.
   - `borrador: si` para verlo solo en tu computadora.
3. Escribe debajo: `## Subtítulo`, `**negrita**`, `- lista`, `[texto](/enlace)`.
   Las fotos van en `public/blog-img/` y se ponen con `![qué se ve](/blog-img/foto.webp)`.
4. Míralo con `npm run dev` en `localhost:5173/blog` y publícalo con `npm run build` y `vercel deploy --prod`.

El artículo entra solo en el blog, en el inicio, en `sitemap.xml` y en `rss.xml`.
No cambies el nombre de un archivo ya publicado: se rompe el enlace que Google conoce.
