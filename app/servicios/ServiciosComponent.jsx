'use client';
import NavigationBar from 'components/NavigationBar';
import imagenServicios01 from 'public/images/imagenservicios01.jpg';
import serviciosbgB from 'public/images/serviciosbgB.jpg';
import ServicioCard from './ServicioCard';
import { useT, useLang } from 'components/LanguageContext';

const monedas = {
    CL: { locale: 'es-CL', prefijo: '$' },
    MX: { locale: 'es-MX', prefijo: '$', sufijo: ' MXN' },
    LATAM: { locale: 'en-US', prefijo: 'US$' }
};

function presentarTarifa(tarifa, mercado, en) {
    if (mercado === 'MX' && !tarifa) {
        return {
            precio: en ? 'Price on request (MXN)' : 'Precio a consultar (MXN)',
            cotizar: true
        };
    }

    const { importe, desde, pago } = tarifa;
    const { locale, prefijo, sufijo = '' } = monedas[mercado];
    const precio = (desde ? (en ? 'From ' : 'Desde ') : '') + prefijo + importe.toLocaleString(locale) + sufijo;
    let cuotas;
    if (pago === 'mensual') cuotas = en ? '/month' : '/mes';
    if (pago === 'unico') cuotas = en ? 'One-time payment' : 'Pago Único';
    if (typeof pago === 'number') cuotas = en ? `${pago} installments` : `Pago en ${pago} cuotas`;
    return { precio, cuotas };
}

const ServiciosComponent = () => {
    const t = useT();
    const { lang, region, regionReady } = useLang();
    const en = lang === 'en';
    // Sin selección explícita (p. ej., una visita directa) se conserva la tarifa original del idioma.
    const mercado = region ?? (en ? 'LATAM' : 'CL');

    // MX queda sin tarifa hasta confirmar cada importe en pesos mexicanos.
    // Cada tarifa admite "desde" y "pago" (mensual, unico o número de cuotas).
    const servicios = [
        {
            id: 'Web_Care_Lite',
            tarifas: {
                CL: { importe: 9990, pago: 'mensual' },
                MX: null,
                LATAM: { importe: 10, pago: 'mensual' }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFFFF]',
            titulo: 'Web Care Lite',
            descripcion: 'Plan básico para mantener tu sitio activo y respaldado. Respaldo mensual. Monitoreo general. Soporte básico. Revisión técnica. Ideal para clientes actuales.',
            imagen: imagenServicios01
        },
        {
            id: 'Integraciones',
            tarifas: {
                CL: { importe: 159990, desde: true },
                MX: null,
                LATAM: { importe: 159.99, desde: true }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFF00]',
            titulo: 'Integraciones',
            descripcion: 'Conectamos tu negocio con CRM, sistemas de gestión, plataformas de pago, reservas, ecommerce, WhatsApp y otras herramientas empresariales. Valor final según plataformas, alcance y complejidad de la integración. Áreas que podemos integrar: CRM · ERP · Pagos · Ecommerce · WMS · Logística · GPS & Flotas · Residuos · Inventario · RRHH · BI · IoT · Automatización · IA',
            imagen: imagenServicios01
        },
        {
            id: 'Web_Care_Pro',
            tarifas: {
                CL: { importe: 49990, pago: 'mensual' },
                MX: null,
                LATAM: { importe: 50, pago: 'mensual' }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#613DD2]',
            titulo: 'Web Care Pro',
            descripcion: 'Mantención continua con soporte prioritario y mejoras mensuales. Cambios mensuales. Respaldo frecuente. Optimización de velocidad. Soporte prioritario. Ideal para empresas activas.',
            imagen: imagenServicios01
        },
        {
            id: 'Sistema_Comercial_Inteligente',
            tarifas: {
                CL: { importe: 149990, pago: 'mensual' },
                MX: null,
                LATAM: { importe: 149.99, pago: 'mensual' }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFFFF]',
            titulo: 'Sistema Comercial Inteligente',
            descripcion: 'Sistema digital para captar clientes, automatizar contactos y vender más. Landing o web optimizada. WhatsApp inteligente. Formularios automáticos. Seguimiento de leads. Métricas mensuales. Ideal para negocios que quieren crecer online.',
            imagen: imagenServicios01
        },
        {
            id: 'Diagnóstico_Comercial_Inteligente',
            tarifas: {
                CL: { importe: 149990, pago: 'unico' },
                MX: null,
                LATAM: { importe: 150, pago: 'unico' }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFF00]',
            titulo: 'Diagnóstico Comercial Inteligente',
            descripcion: 'Análisis estratégico de tu negocio para detectar oportunidades de venta. Revisión de web, redes y canales de venta. Detección de fugas de clientes. Oportunidades de crecimiento. Recomendaciones prácticas inmediatas. Informe ejecutivo profesional. Plan de acción inicial. Ideal para empresas que quieren vender más y tomar mejores decisiones.',
            imagen: imagenServicios01
        },
        {
            id: 'Sistema_de_Captación_Digital',
            tarifas: {
                CL: { importe: 299990, pago: 3 },
                MX: null,
                LATAM: { importe: 309.99, pago: 3 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFFFF]',
            titulo: 'Sistema de Captación Digital',
            descripcion: 'Landing page profesional enfocada en generar clientes, reservas o ventas directas. Diseño moderno. WhatsApp integrado. Formulario de contacto. Adaptado a celulares. Hosting y dominio. Ideal para negocios que quieren resultados rápidos.',
            imagen: imagenServicios01
        },
        {
            id: 'Web_Corporativa_Pro',
            tarifas: {
                CL: { importe: 469990, pago: 3 },
                MX: null,
                LATAM: { importe: 480, pago: 3 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#613DD2]',
            titulo: 'Web Corporativa Pro',
            descripcion: 'Sitio web profesional para empresas que quieren destacar y generar confianza online. Diseño premium. Hasta 10 secciones. WhatsApp y formulario. SEO y velocidad. Google Analytics. 3 meses de soporte. Ideal para marcas serias.',
            imagen: imagenServicios01
        },
        {
            id: 'Web_Gestionable',
            tarifas: {
                CL: { importe: 649990, pago: 3 },
                MX: null,
                LATAM: { importe: 669.99, pago: 3 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFFFF]',
            titulo: 'Web Gestionable',
            descripcion: 'Página web profesional con panel administrador para actualizar contenido sin depender de terceros. Panel autoadministrable. Diseño profesional. Responsive móvil. WhatsApp o formulario. Escalable. Soporte inicial. Ideal para empresas activas y negocios en crecimiento.',
            imagen: imagenServicios01
        },
        {
            id: 'Tienda_Online_Inicial',
            tarifas: {
                CL: { importe: 379990, pago: 3 },
                MX: null,
                LATAM: { importe: 389.99, pago: 3 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFF00]',
            titulo: 'Tienda Online Inicial',
            descripcion: 'Empieza a vender online con una tienda profesional lista para operar. Catálogo de productos. Carrito de compra. Pagos integrados. WhatsApp ventas. Responsive. Ideal para pymes y emprendedores.',
            imagen: imagenServicios01
        },
        {
            id: 'Ecommerce_Growth',
            tarifas: {
                CL: { importe: 699990, pago: 3 },
                MX: null,
                LATAM: { importe: 719.99, pago: 3 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#613DD2]',
            titulo: 'Ecommerce Growth',
            descripcion: 'Tienda online profesional para vender 24/7 con pagos automáticos y gestión completa. Carrito de compra. WebPay y MercadoPago. Stock y envíos. Categorías y filtros. Responsive móvil. 6 meses de soporte. Ideal para negocios que quieren escalar ventas online.',
            imagen: imagenServicios01
        },
        {
            id: 'App_MVP',
            tarifas: {
                CL: { importe: 1990000, pago: 3 },
                MX: null,
                LATAM: { importe: 2000, pago: 4 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#FFFFFF]',
            titulo: 'App MVP',
            descripcion: 'Convierte tu idea en un prototipo funcional de app antes de invertir en desarrollo completo. Pantallas principales. Flujo interactivo. Diseño UX/UI. Ajustes iniciales. Base para desarrollo real. Ideal para startups, emprendedores y empresas. Antes de invertir en una app completa, valida la idea con un MVP profesional.',
            imagen: imagenServicios01
        },
        {
            id: 'App_Móvil_Android/iOS',
            tarifas: {
                CL: { importe: 4500000, pago: 6 },
                MX: null,
                LATAM: { importe: 5000, pago: 6 }
            },
            fondoCart: serviciosbgB,
            fondocolor: 'bg-[#613DD2]',
            titulo: 'App Móvil Android/iOS',
            descripcion: 'Aplicación móvil profesional lista para operar y crecer en Android e iOS. Desarrollo a medida. Panel administrativo. Integraciones. Escalable. Publicación en tiendas. Ideal para empresas y plataformas.',
            imagen: imagenServicios01
        },
    ];

    return (
        <>
            <NavigationBar />
            <main data-region-pending={!regionReady || undefined} className="relative flex-grow bg-white">
                {servicios.map((item) => (
                    <ServicioCard
                        id={item.id}
                        key={item.id}
                        fondoCart={item.fondoCart}
                        fondocolor={item.fondocolor}
                        titulo={t(item.titulo)}
                        {...presentarTarifa(item.tarifas[mercado], mercado, en)}
                        descripcion={t(item.descripcion)}
                        imagen={item.imagen}
                    />
                ))}

                {mercado === 'LATAM' && (
                    <section className="relative bg-gray-800 text-white px-6 pt-16 pb-28">
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-bold font-RobotoCondensed text-[rgb(255,255,0)] mb-4">
                                {en ? 'International Pricing' : 'Precios internacionales'}
                            </h2>
                            <p className="text-lg md:text-xl font-Roboto opacity-80 leading-relaxed">
                                {en
                                    ? 'Our services are available to businesses in Chile, Mexico, Spain and the United States. All prices are listed in USD. Local payment arrangements and applicable taxes will be confirmed during the quotation process.'
                                    : 'Ofrecemos nuestros servicios a empresas en Chile, México, España y Estados Unidos. Todos los precios se expresan en USD. Las condiciones de pago locales y los impuestos aplicables se confirmarán al cotizar.'}
                            </p>
                        </div>
                    </section>
                )}
            </main>
        </>
    );
};

export default ServiciosComponent;
