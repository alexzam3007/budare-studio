const whatsappNumber = "+54 9 11 2400-2957";

export const siteConfig = {
  brand: "Budare STUDIO",
  visualId: "b.",
  descriptor: "Digital & Creative STUDIO",
  tagline: "Aquí se cocinan grandes ideas.",
  positioning: "Creatividad con raíces.",
  description: "Estudio creativo en la Ciudad Autónoma de Buenos Aires, Argentina. Estrategia digital, creación de contenido, producción audiovisual y gestión de redes sociales para restaurantes, cafeterías y marcas.",
  telephone: whatsappNumber,
  whatsappUrl: `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`,
  instagramUrl: "https://www.instagram.com/somos.budare/",
  email: "budarestudio21@gmail.com",
  location: "CIUDAD AUTÓNOMA DE BUENOS AIRES",
};

export const displayBrand = siteConfig.brand.replace(" ", "\u00a0");
