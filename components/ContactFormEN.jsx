'use client';

import { useState } from 'react';
import { useLang, useT } from 'components/LanguageContext';

// Los mensajes se envían con Web3Forms (cuenta latasoftweb@gmail.com).
// El access key es público: Web3Forms lo diseñó para ir en el código de la página.
const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = 'a176e282-d1b8-4b37-945a-32a62fccfc8b';

const countries = [
  'Chile',
  'Mexico',
  'Spain',
  'United States (Utah)',
  'United States (Arizona)',
  'United States (Nevada)',
  'United States (California)',
];

// Chile y México tienen su propia región en el selector del sitio.
const latamCountries = [
  'AR', 'BZ', 'BO', 'BR', 'CO', 'CR', 'CU', 'EC', 'SV', 'GT', 'GY', 'GF',
  'HT', 'HN', 'NI', 'PA', 'PY', 'PE', 'PR', 'DO', 'SR', 'UY', 'VE',
];

const services = [
  'Web Care Lite',
  'Integraciones',
  'Web Care Pro',
  'Sistema Comercial Inteligente',
  'Diagnóstico Comercial Inteligente',
  'Sistema de Captación Digital',
  'Web Corporativa Pro',
  'Web Gestionable',
  'Tienda Online Inicial',
  'Ecommerce Growth',
  'App MVP',
  'App Móvil Android/iOS',
];

const budgets = ['$100 - $500', '$500 - $1K', '$1K - $2K', '$2K - $3K', '$3K - $5K', '+$5K', '+$10K'];

const inputClass =
  'w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#5F3ED9]';
const labelClass = 'block text-left text-base font-semibold text-gray-800 mb-2';

const ContactFormEN = () => {
  const { lang, region } = useLang();
  const t = useT();
  const [status, setStatus] = useState('idle');
  const english = lang === 'en';
  const localCountry = region === 'MX' ? t('México') : region === 'CL' ? 'Chile' : null;
  const currency = { CL: 'CLP', MX: 'MXN' }[region] ?? 'USD';
  const countryNames = region === 'LATAM' ? new Intl.DisplayNames(lang, { type: 'region' }) : null;
  const labels = {
    name: english ? 'Name' : 'Nombre',
    company: english ? 'Company' : 'Empresa',
    email: english ? 'Email' : 'Correo electrónico',
    phone: english ? 'Phone' : 'Teléfono',
    country: english ? 'Country' : 'País',
    budget: `${english ? 'Budget' : 'Presupuesto'} (${currency})`,
    services: english ? 'Services' : 'Servicios',
    details: english ? 'Project Details' : 'Detalles del proyecto',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.getAll('service').length === 0) {
      setStatus('noService');
      return;
    }

    // Datos que llegan en el correo (las casillas de servicios se juntan en una línea)
    const payload = {
      access_key: ACCESS_KEY,
      subject: english ? 'New contact form message (English website)' : 'Nuevo mensaje de contacto (sitio en español)',
      from_name: english ? 'Latasoft website' : 'Sitio web de Latasoft',
      [labels.name]: data.get('name'),
      [labels.company]: data.get('company'),
      Email: data.get('email'),
      [labels.phone]: data.get('phone'),
      [labels.country]: data.get('country'),
      [labels.budget]: data.get('budget') || (english ? 'Not specified' : 'Sin especificar'),
      [labels.services]: data.getAll('service').join(', '),
      [labels.details]: data.get('details'),
      botcheck: data.get('botcheck') ? true : undefined,
    };

    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message || 'Request failed');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="bg-white bg-opacity-90 rounded-md p-8 text-gray-800 text-center">
        <h4 className="text-2xl font-bold font-RobotoCondensed mb-2">{english ? 'Thank you!' : '¡Gracias!'}</h4>
        <p className="text-lg">
          {english ? 'We received your message and will get back to you soon.' : 'Recibimos tu mensaje y te responderemos pronto.'}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white bg-opacity-90 rounded-md p-6 md:p-10 text-left grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Campo oculto contra spam: las personas no lo ven, los robots sí lo llenan */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
      <div>
        <label htmlFor="cf-name" className={labelClass}>{labels.name} *</label>
        <input id="cf-name" name="name" type="text" required autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="cf-company" className={labelClass}>{labels.company}</label>
        <input id="cf-company" name="company" type="text" autoComplete="organization" className={inputClass} />
      </div>
      <div>
        <label htmlFor="cf-email" className={labelClass}>{labels.email} *</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={labelClass}>{english ? 'Phone number' : labels.phone}</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
      </div>
      <div>
        <label htmlFor="cf-country" className={labelClass}>{labels.country}{!localCountry && ' *'}</label>
        {localCountry ? (
          <input id="cf-country" name="country" value={localCountry} readOnly className={inputClass} />
        ) : (
          <select key={region} id="cf-country" name="country" required defaultValue="" className={inputClass}>
            <option value="" disabled>{english ? 'Select a country' : 'Selecciona un país'}</option>
            {(countryNames ? latamCountries : countries).map((country) => (
              <option key={country}>{countryNames ? countryNames.of(country) : country}</option>
            ))}
          </select>
        )}
      </div>
      <div>
        <label htmlFor="cf-budget" className={labelClass}>
          {labels.budget} {localCountry ? (english ? '(optional)' : '(opcional)') : '*'}
        </label>
        {localCountry ? (
          <input key={currency} id="cf-budget" name="budget" type="number" min="0" step={region === 'CL' ? '1' : '0.01'} inputMode="decimal" className={inputClass} />
        ) : (
          <select id="cf-budget" name="budget" required defaultValue="" className={inputClass}>
            <option value="" disabled>{english ? 'Select a range' : 'Selecciona un rango'}</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        )}
      </div>

      <fieldset className="md:col-span-2">
        <legend className={labelClass}>{english ? 'Service you need' : 'Servicio que necesitas'} *</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 mt-1">
          {services.map((s, i) => (
            <label key={s} htmlFor={`cf-service-${i}`} className="flex items-center gap-3 text-gray-800 cursor-pointer">
              <input id={`cf-service-${i}`} type="checkbox" name="service" value={t(s)} className="h-5 w-5 accent-[#5F3ED9]" />
              <span>{t(s)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="md:col-span-2">
        <label htmlFor="cf-details" className={labelClass}>{labels.details} *</label>
        <textarea
          id="cf-details"
          name="details"
          required
          rows={5}
          placeholder={english ? 'Tell us about your project and what you need.' : 'Cuéntanos sobre tu proyecto y lo que necesitas.'}
          className={inputClass}
        />
      </div>

      <div className="md:col-span-2">
        {status === 'noService' && (
          <p role="alert" className="mb-4 text-red-700 font-medium">
            {english ? 'Please select at least one service.' : 'Selecciona al menos un servicio.'}
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="mb-4 text-red-700 font-medium">
            {english
              ? "We couldn't send your message. Please try again or write to contacto@latasoft.cl."
              : 'No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos a contacto@latasoft.cl.'}
          </p>
        )}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full md:w-auto bg-[#5F3ED9] hover:bg-[#4C34B3] disabled:opacity-60 text-white font-semibold py-3 px-12 rounded-full text-lg transition-all duration-300"
        >
          {status === 'sending' ? (english ? 'Sending...' : 'Enviando...') : (english ? 'Send' : 'Enviar')}
        </button>
      </div>
    </form>
  );
};

export default ContactFormEN;
