// Servicios y Contacto comparten los nombres y la disponibilidad por mercado.
// La ausencia de una tarifa indica que el servicio no se ofrece en esa región.
const catalogo = [
    {
        id: 'Web_Care_Lite',
        tarifas: {
            CL: { importe: 9990, pago: 'mensual' },
            MX: { importe: 349, orden: 7 },
            LATAM: { importe: 10, pago: 'mensual' }
        },
        fondocolor: 'bg-[#FFFFFF]',
        titulo: 'Web Care Lite',
        descripcion: 'Plan básico para mantener tu sitio activo y respaldado. Respaldo mensual. Monitoreo general. Soporte básico. Revisión técnica. Ideal para clientes actuales.'
    },
    {
        id: 'Integraciones',
        tarifas: {
            CL: { importe: 159990, desde: true },
            LATAM: { importe: 159.99, desde: true }
        },
        fondocolor: 'bg-[#FFFF00]',
        titulo: 'Integraciones',
        descripcion: 'Conectamos tu negocio con CRM, sistemas de gestión, plataformas de pago, reservas, ecommerce, WhatsApp y otras herramientas empresariales. Valor final según plataformas, alcance y complejidad de la integración. Áreas que podemos integrar: CRM · ERP · Pagos · Ecommerce · WMS · Logística · GPS & Flotas · Residuos · Inventario · RRHH · BI · IoT · Automatización · IA'
    },
    {
        id: 'Web_Care_Pro',
        tarifas: {
            CL: { importe: 49990, pago: 'mensual' },
            LATAM: { importe: 50, pago: 'mensual' }
        },
        fondocolor: 'bg-[#613DD2]',
        titulo: 'Web Care Pro',
        descripcion: 'Mantención continua con soporte prioritario y mejoras mensuales. Cambios mensuales. Respaldo frecuente. Optimización de velocidad. Soporte prioritario. Ideal para empresas activas.'
    },
    {
        id: 'App_Care_Pro',
        tarifas: {
            MX: { importe: 849, orden: 8 }
        },
        fondocolor: 'bg-[#613DD2]',
        titulo: 'App Care Pro',
        descripcion: 'Soporte y mantenimiento para tu aplicación móvil. Contáctanos para conocer el alcance del plan'
    },
    {
        id: 'Sistema_Comercial_Inteligente',
        tarifas: {
            CL: { importe: 149990, pago: 'mensual' },
            LATAM: { importe: 149.99, pago: 'mensual' }
        },
        fondocolor: 'bg-[#FFFFFF]',
        titulo: 'Sistema Comercial Inteligente',
        descripcion: 'Sistema digital para captar clientes, automatizar contactos y vender más. Landing o web optimizada. WhatsApp inteligente. Formularios automáticos. Seguimiento de leads. Métricas mensuales. Ideal para negocios que quieren crecer online.'
    },
    {
        id: 'Diagnóstico_Comercial_Inteligente',
        tarifas: {
            CL: { importe: 149990, pago: 'unico' },
            LATAM: { importe: 150, pago: 'unico' }
        },
        fondocolor: 'bg-[#FFFF00]',
        titulo: 'Diagnóstico Comercial Inteligente',
        descripcion: 'Análisis estratégico de tu negocio para detectar oportunidades de venta. Revisión de web, redes y canales de venta. Detección de fugas de clientes. Oportunidades de crecimiento. Recomendaciones prácticas inmediatas. Informe ejecutivo profesional. Plan de acción inicial. Ideal para empresas que quieren vender más y tomar mejores decisiones.'
    },
    {
        id: 'Sistema_de_Captación_Digital',
        tarifas: {
            CL: { importe: 299990, pago: 3 },
            MX: { importe: 5999, orden: 2, titulo: 'Landing Page' },
            LATAM: { importe: 309.99, pago: 3 }
        },
        fondocolor: 'bg-[#FFFFFF]',
        titulo: 'Sistema de Captación Digital',
        descripcion: 'Landing page profesional enfocada en generar clientes, reservas o ventas directas. Diseño moderno. WhatsApp integrado. Formulario de contacto. Adaptado a celulares. Hosting y dominio. Ideal para negocios que quieren resultados rápidos.'
    },
    {
        id: 'Web_Corporativa_Pro',
        tarifas: {
            CL: { importe: 469990, pago: 3 },
            MX: { importe: 9490, orden: 1, titulo: 'Web Corporativa' },
            LATAM: { importe: 480, pago: 3 }
        },
        fondocolor: 'bg-[#613DD2]',
        titulo: 'Web Corporativa Pro',
        descripcion: 'Sitio web profesional para empresas que quieren destacar y generar confianza online. Diseño premium. Hasta 10 secciones. WhatsApp y formulario. SEO y velocidad. Google Analytics. 3 meses de soporte. Ideal para marcas serias.'
    },
    {
        id: 'Web_Gestionable',
        tarifas: {
            CL: { importe: 649990, pago: 3 },
            MX: { importe: 11990, orden: 3 },
            LATAM: { importe: 669.99, pago: 3 }
        },
        fondocolor: 'bg-[#FFFFFF]',
        titulo: 'Web Gestionable',
        descripcion: 'Página web profesional con panel administrador para actualizar contenido sin depender de terceros. Panel autoadministrable. Diseño profesional. Responsive móvil. WhatsApp o formulario. Escalable. Soporte inicial. Ideal para empresas activas y negocios en crecimiento.'
    },
    {
        id: 'Tienda_Online_Inicial',
        tarifas: {
            CL: { importe: 379990, pago: 3 },
            MX: { importe: 13990, orden: 4 },
            LATAM: { importe: 389.99, pago: 3 }
        },
        fondocolor: 'bg-[#FFFF00]',
        titulo: 'Tienda Online Inicial',
        descripcion: 'Empieza a vender online con una tienda profesional lista para operar. Catálogo de productos. Carrito de compra. Pagos integrados. WhatsApp ventas. Responsive. Ideal para pymes y emprendedores.'
    },
    {
        id: 'Ecommerce_Growth',
        tarifas: {
            CL: { importe: 699990, pago: 3 },
            LATAM: { importe: 719.99, pago: 3 }
        },
        fondocolor: 'bg-[#613DD2]',
        titulo: 'Ecommerce Growth',
        descripcion: 'Tienda online profesional para vender 24/7 con pagos automáticos y gestión completa. Carrito de compra. WebPay y MercadoPago. Stock y envíos. Categorías y filtros. Responsive móvil. 6 meses de soporte. Ideal para negocios que quieren escalar ventas online.'
    },
    {
        id: 'App_MVP',
        tarifas: {
            CL: { importe: 1990000, pago: 3 },
            MX: { importe: 34990, orden: 5, titulo: 'Prototipo de App' },
            LATAM: { importe: 2000, pago: 4 }
        },
        fondocolor: 'bg-[#FFFFFF]',
        titulo: 'App MVP',
        descripcion: 'Convierte tu idea en un prototipo funcional de app antes de invertir en desarrollo completo. Pantallas principales. Flujo interactivo. Diseño UX/UI. Ajustes iniciales. Base para desarrollo real. Ideal para startups, emprendedores y empresas. Antes de invertir en una app completa, valida la idea con un MVP profesional.'
    },
    {
        id: 'App_Móvil_Android/iOS',
        tarifas: {
            CL: { importe: 4500000, pago: 6 },
            MX: { importe: 79990, orden: 6, pago: 3, titulo: 'App Móvil' },
            LATAM: { importe: 5000, pago: 6 }
        },
        fondocolor: 'bg-[#613DD2]',
        titulo: 'App Móvil Android/iOS',
        descripcion: 'Aplicación móvil profesional lista para operar y crecer en Android e iOS. Desarrollo a medida. Panel administrativo. Integraciones. Escalable. Publicación en tiendas. Ideal para empresas y plataformas.'
    },
];

export function serviciosPara(mercado) {
    const disponibles = catalogo.filter(item => item.tarifas[mercado]);
    if (mercado === 'MX') {
        disponibles.sort((a, b) => a.tarifas.MX.orden - b.tarifas.MX.orden);
    }

    return disponibles.map(({ id, titulo, descripcion, fondocolor, tarifas }) => {
        const tarifa = tarifas[mercado];
        return { id, titulo: tarifa.titulo ?? titulo, descripcion, fondocolor, tarifa };
    });
}
