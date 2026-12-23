import { site } from './site';

export type IconeLink = 'site' | 'whatsapp' | 'instagram' | 'agenda' | 'mapa';

export interface ItemLinkBio {
  id: string;
  titulo: string;
  subtitulo?: string;
  href: string;
  externo: boolean;
  destaque?: boolean;
  icone: IconeLink;
}

export const linksBio = {
  meta: {
    title: `Links | ${site.nome} — ${site.titulo}`,
    description:
      'Acesse o site oficial, agendamento pelo WhatsApp, Instagram, horários e consultórios de Iocyene Barbosa, psicanalista clínica em Goiânia e online.',
  },
  logoAlt: `${site.nome} · ${site.titulo}`,
  registro: site.cbpc,
  subtitulo: 'Atendimento presencial em Goiânia e online',
  frase: site.fraseMarca,
  itens: [
    {
      id: 'site',
      titulo: 'Visite meu site',
      subtitulo: 'Conheça meu trabalho',
      href: '/',
      externo: false,
      icone: 'site',
    },
    {
      id: 'whatsapp',
      titulo: 'Agende sua consulta',
      subtitulo: 'Fale comigo no WhatsApp',
      href: site.whatsappUrl,
      externo: true,
      icone: 'whatsapp',
    },
    {
      id: 'instagram',
      titulo: 'Instagram',
      subtitulo: site.instagram,
      href: site.instagramUrl,
      externo: true,
      icone: 'instagram',
    },
    {
      id: 'agenda',
      titulo: 'Agenda e horários',
      subtitulo: 'Terças, quintas e sábados',
      href: '/#agenda',
      externo: false,
      icone: 'agenda',
    },
    {
      id: 'localizacao',
      titulo: 'Locais de atendimento',
      subtitulo: 'Clínica Revine e ISPB-Asgard',
      href: '/#localizacao',
      externo: false,
      icone: 'mapa',
    },
  ] as ItemLinkBio[],
  rodape: {
    assinatura: site.assinatura,
    local: `${site.cidade} · Presencial e Online`,
  },
} as const;

