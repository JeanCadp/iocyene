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
      subtitulo: 'Conheça meu trabalho, abordagem e dúvidas frequentes',
      href: '/',
      externo: false,
      destaque: false,
      icone: 'site',
    },
    {
      id: 'whatsapp',
      titulo: 'Agende sua consulta',
      subtitulo: 'Conversar diretamente pelo WhatsApp',
      href: site.whatsappUrl,
      externo: true,
      destaque: true,
      icone: 'whatsapp',
    },
    {
      id: 'instagram',
      titulo: 'Instagram',
      subtitulo: site.instagram,
      href: site.instagramUrl,
      externo: true,
      destaque: false,
      icone: 'instagram',
    },
    {
      id: 'agenda',
      titulo: 'Agenda e horários',
      subtitulo: 'Terças, quintas e sábados',
      href: '/#agenda',
      externo: false,
      destaque: false,
      icone: 'agenda',
    },
    {
      id: 'localizacao',
      titulo: 'Consultórios em Goiânia',
      subtitulo: 'Setor Sul (Revine) e Jardim América (ISPB)',
      href: '/#localizacao',
      externo: false,
      destaque: false,
      icone: 'mapa',
    },
  ] as ItemLinkBio[],
  rodape: {
    assinatura: site.assinatura,
    local: `${site.cidade} · Presencial e Online`,
  },
} as const;
