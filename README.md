# Formar Capacitaciones — Sitio web administrable de venta de cursos

Proyecto construido con **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase + Mercado Pago**.

## 1. Instalación

```bash
npm install
```

## 2. Configurar Supabase

1. Creá un proyecto en [supabase.com](https://supabase.com).
2. Andá a **SQL Editor** y ejecutá el contenido completo de `schema.sql` (crea tablas, RLS, bucket de storage y datos de prueba).
3. Andá a **Authentication → Users** y creá manualmente el usuario administrador (email + contraseña) que usarás para entrar a `/admin`.
4. Copiá `Project URL` y `anon public key` desde **Project Settings → API**.

## 3. Variables de entorno

Copiá `.env.example` a `.env.local` y completá:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
MERCADOPAGO_ACCESS_TOKEN=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

El `MERCADOPAGO_ACCESS_TOKEN` se obtiene desde tu cuenta de [Mercado Pago Developers](https://www.mercadopago.com.ar/developers/panel). Si no lo configurás, el checkout sigue funcionando en modo demo (registra la orden en Supabase pero no genera un pago real).

## 4. Correr en desarrollo

```bash
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

- Landing page: `/`
- Detalle de curso: `/cursos/[slug]`
- Panel admin: `/admin` (requiere el usuario creado en el paso 2)

## 5. Estructura principal

```
schema.sql                          -> Esquema SQL de Supabase (tablas, RLS, seed)
tailwind.config.ts                  -> Paleta de marca y gradiente
src/lib/supabase.ts                 -> Cliente de Supabase
src/lib/format.ts                   -> Formateo de precios en ARS
src/types/index.ts                  -> Tipos compartidos (Course, Category, CartItem)
src/context/CartContext.tsx         -> Store del carrito (Zustand + persistencia local)
src/components/Header.tsx           -> Navegación
src/components/CartDrawer.tsx       -> Botón flotante + modal del carrito
src/components/CourseCatalog.tsx    -> Buscador y grilla de cursos (client component)
src/components/AddToCartButton.tsx  -> Botón de inscripción en el detalle de curso
src/app/layout.tsx                  -> Layout raíz + metadatos SEO globales
src/app/page.tsx                    -> Landing page
src/app/cursos/[slug]/page.tsx      -> Detalle de curso con SEO + Schema.org
src/app/gracias/page.tsx            -> Página de confirmación post-pago
src/app/admin/page.tsx              -> Panel de administración (login + CRUD)
src/app/api/checkout/route.ts       -> Crea la orden y la preferencia de Mercado Pago
src/app/api/checkout/webhook/route.ts -> Webhook que confirma el pago
```

## 6. Despliegue

El proyecto está listo para desplegarse en [Vercel](https://vercel.com):

1. Subí el repositorio a GitHub.
2. Importalo en Vercel.
3. Cargá las mismas variables de entorno del paso 3 (con `NEXT_PUBLIC_SITE_URL` apuntando a tu dominio de producción).
4. En Mercado Pago, configurá la `notification_url` del webhook con tu dominio productivo (ya se arma automáticamente a partir de `NEXT_PUBLIC_SITE_URL`).

## 7. Notas de seguridad

- La protección real de `/admin` la da **Supabase Auth + Row Level Security**: solo usuarios autenticados pueden insertar/editar/eliminar en `courses`, `categories` y leer `orders` (ver políticas en `schema.sql`).
- Considerá agregar un `middleware.ts` que redirija a `/admin` si no hay sesión activa, para una capa adicional de protección a nivel de rutas (opcional, ya que el CRUD sin sesión fallará igualmente por RLS).
