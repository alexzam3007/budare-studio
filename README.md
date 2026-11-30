This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Para publicar Budare, configurá `SITE_URL` con el origen HTTPS del sitio en el entorno de build. Se usa para el enlace canónico, el sitemap y las URL absolutas de la vista previa social. En Vercel se puede usar el dominio de producción que provee `VERCEL_PROJECT_PRODUCTION_URL`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Cotización del plan Personalizado

El configurador suma las tarifas de los servicios seleccionados y envía por correo el detalle y el total. Configurá estas variables en el entorno del servidor:

- `BUDARE_QUOTE_PRICES` contiene un objeto JSON que asigna a cada ID de `app/services.ts` su tarifa en unidades monetarias menores, por ejemplo centavos para ARS.
- `BUDARE_QUOTE_CURRENCY` contiene el código ISO de la moneda.
- `BUDARE_QUOTE_FROM` contiene una dirección remitente de un dominio verificado en Resend.
- `RESEND_API_KEY` contiene la clave del proveedor de correo.

Si falta configurar el envío o alguna de las tarifas seleccionadas, el configurador ofrece consultar por correo con la selección ya incluida.
