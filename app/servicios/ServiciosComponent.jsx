'use client';
import NavigationBar from 'components/NavigationBar';
import imagenServicios01 from 'public/images/imagenservicios01.jpg';
import serviciosbgB from 'public/images/serviciosbgB.jpg';
import ServicioCard from './ServicioCard';
import { serviciosPara } from './catalogo';
import { useT, useLang } from 'components/LanguageContext';

const monedas = {
    CL: { locale: 'es-CL', prefijo: '$' },
    MX: { locale: 'es-MX', prefijo: '$', sufijo: ' MXN' },
    LATAM: { locale: 'en-US', prefijo: 'US$' }
};

function presentarTarifa(tarifa, mercado, en) {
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
    const servicios = serviciosPara(mercado);

    return (
        <>
            <NavigationBar />
            <main data-region-pending={!regionReady || undefined} className="relative flex-grow bg-white">
                {servicios.map((item) => (
                    <ServicioCard
                        id={item.id}
                        key={item.id}
                        fondoCart={serviciosbgB}
                        fondocolor={item.fondocolor}
                        titulo={t(item.titulo)}
                        {...presentarTarifa(item.tarifa, mercado, en)}
                        descripcion={t(item.descripcion)}
                        imagen={imagenServicios01}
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
