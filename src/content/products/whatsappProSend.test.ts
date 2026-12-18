import { describe, it, expect } from 'vitest';
import { whatsappProSendPage } from './whatsappProSend';

function collectTexts(value: unknown, out: string[]): void {
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectTexts(item, out));
    return;
  }
  if (typeof value === 'object' && value !== null) {
    Object.values(value).forEach((item) => collectTexts(item, out));
  }
}

describe('whatsappProSendPage', () => {
  it('expone slug, nombre y resumen del producto', () => {
    expect(whatsappProSendPage.slug).toBe('whatsappprosend');
    expect(whatsappProSendPage.name).toBe('WhatsAppProSend');
    expect(whatsappProSendPage.tagline.length).toBeGreaterThan(0);
    expect(whatsappProSendPage.summary).toContain('sesión de WhatsApp Web');
  });

  it('describe 7 funcionalidades del producto', () => {
    expect(whatsappProSendPage.features).toHaveLength(7);
    whatsappProSendPage.features.forEach((feature) => {
      expect(feature.title.length).toBeGreaterThan(0);
      expect(feature.text.length).toBeGreaterThan(0);
    });
  });

  it('detalla la instalación con chrome://extensions y el enlace de la sesión', () => {
    expect(whatsappProSendPage.installSteps.length).toBeGreaterThanOrEqual(7);
    const joined = whatsappProSendPage.installSteps.join(' ');
    expect(joined).toContain('chrome://extensions');
    expect(joined).toContain('https://web.whatsapp.com/');
    // La pestaña abierta de antes no tiene el codigo inyectado: sin recargarla
    // el panel no encuentra la cuenta y parece que la extension no funciona.
    expect(joined).toMatch(/recárgala/);
    // El canal ADB se retiro del producto: ya no hay puente que instalar.
    expect(joined).not.toMatch(/native-launcher|install\.exe|bluetooth/i);
  });

  it('guía el uso en 6 pasos con capturas accesibles', () => {
    expect(whatsappProSendPage.usageSteps).toHaveLength(6);
    whatsappProSendPage.usageSteps.forEach((step) => {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.text.length).toBeGreaterThan(0);
      if (step.image !== undefined) {
        expect(step.imageAlt?.trim().length).toBeGreaterThan(0);
      }
    });
    // Cuatro capturas, no cinco: la del panel de cuentas mostraba el puente ADB
    // retirado ("Puente: conectado", "Reiniciar puente", seriales de celulares)
    // y no se puede regenerar sin Chrome, asi que el paso va sin imagen antes
    // que con una que contradice lo que entrega el zip.
    expect(whatsappProSendPage.usageSteps.filter((step) => step.image)).toHaveLength(4);
  });

  it('reutiliza la descarga pública versionada de WhatsAppProSend', () => {
    expect(whatsappProSendPage.download.href).toBe('/files/WhatsAppProSend-1.3.1.zip');
    expect(whatsappProSendPage.download.note).toContain('v1.3.1');
    expect(whatsappProSendPage.access.ctaHref).toBe('/#contacto');
  });

  it('publica la variante BESTPC como segunda descarga del mismo release', () => {
    expect(whatsappProSendPage.downloadAlt?.href).toBe('/files/WhatsAppProSend-BESTPC-1.3.1.zip');
    expect(whatsappProSendPage.downloadAlt?.label).toBe('Descargar BESTPC');
    expect(whatsappProSendPage.downloadAlt?.note).toContain('v1.3.1 BESTPC');
    // La FAQ tiene que decir cuál descargar: las dos comparten id de extensión
    // y la segunda reemplaza a la primera en el mismo perfil de Chrome.
    const faq = whatsappProSendPage.faq.map((entry) => `${entry.question} ${entry.answer}`).join(' ');
    expect(faq).toMatch(/BESTPC/);
    expect(faq).toMatch(/TELEFONO, NOMBRE CLIENTE, VALOR EN MORA/);
    expect(faq).toMatch(/Instala solo una de las dos/);
  });

  it('nombra el zip versionado en el primer paso de instalación', () => {
    expect(whatsappProSendPage.installSteps[0]).toContain('WhatsAppProSend-1.3.1.zip');
  });

  it('pide la sesión de WhatsApp Web enlazada y la pestaña abierta, no celulares por cable', () => {
    const requisitos = whatsappProSendPage.requirements.join(' ');
    expect(requisitos).toMatch(/sesión enlazada en WhatsApp Web/);
    expect(requisitos).toMatch(/pestaña de WhatsApp Web/);
    expect(requisitos).not.toMatch(/Bluetooth|cable USB|depuración por USB/i);
  });

  it('explica los resultados propios del canal WhatsApp Web, con Revisar', () => {
    const estados = whatsappProSendPage.results.map((result) => result.status);
    expect(estados).toEqual(['Enviado', 'Sin WhatsApp', 'Pendiente', 'Revisar', 'Error']);
  });

  it('menciona la sesión del navegador, la cuota diaria, el ritmo y el límite de solo texto', () => {
    const texts: string[] = [];
    collectTexts(whatsappProSendPage, texts);
    const joined = texts.join(' ');
    expect(joined).toContain('web.whatsapp.com');
    expect(joined).toContain('150');
    expect(joined).toContain('solo texto');
    // Los tres relojes del anti-baneo y el acuse: es lo que el comprador tiene
    // que saber antes de instalar, no letra chica.
    expect(joined).toMatch(/40 a 90 segundos/);
    expect(joined).toMatch(/08:00 a 20:00/);
    expect(joined).toMatch(/acuse/);
    // Un número por perfil de Chrome en esta versión
    expect(joined).toMatch(/una sesión por perfil de Chrome/);
  });

  it('advierte el riesgo de bloqueo y pide consentimiento', () => {
    const texts: string[] = [];
    collectTexts(whatsappProSendPage, texts);
    const joined = texts.join(' ');
    expect(joined).toMatch(/bloqueado/);
    expect(joined).toMatch(/consentimiento/);
    expect(joined).toMatch(/condiciones de uso/);
  });

  it('no menciona asistentes ni herramientas de autoría', () => {
    const texts: string[] = [];
    collectTexts(whatsappProSendPage, texts);
    const joined = texts.join(' ');
    expect(joined).not.toMatch(/claude|opencode|\bIA\b/i);
  });
});
