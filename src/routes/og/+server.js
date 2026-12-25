import { ImageResponse } from '@vercel/og';

export const prerender = false;

const cards = {
  home: { section: 'MCENTIRE.CC', text: 'Husband, dad, and builder in Greenville, SC.', footer: 'WORKSHOP / YARD / SOFTWARE' },
  work: { section: 'MCENTIRE.CC / WORK', text: 'Lead Software Engineer at Capital One working with Go and GraphQL federation at scale.', footer: 'BACKEND / PLATFORM / SYSTEMS' }
};

export function GET({ url }) {
  const card = url.searchParams.get('page') === 'work' ? cards.work : cards.home;

  return new ImageResponse(
    {
      type: 'div',
      props: {
        style: { width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f8f7f2', color: '#1b1c19', padding: '58px 68px', fontFamily: 'sans-serif' },
        children: [
          { type: 'div', props: { style: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #fa5423', paddingBottom: '22px', fontSize: '20px', letterSpacing: '2px' }, children: [ { type: 'span', props: { children: card.section } }, { type: 'span', props: { children: 'GREENVILLE, SC' } } ] } },
          { type: 'div', props: { style: { display: 'flex', flexDirection: 'column' }, children: [
            { type: 'div', props: { style: { fontSize: '86px', fontWeight: 700, letterSpacing: '-4px', lineHeight: 1 }, children: 'Morgan McEntire.' } },
            { type: 'div', props: { style: { marginTop: '30px', fontSize: '29px', lineHeight: 1.4, maxWidth: '900px' }, children: card.text } }
          ] } },
          { type: 'div', props: { style: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #fa5423', paddingTop: '22px', fontSize: '20px', letterSpacing: '1px' }, children: [ { type: 'span', props: { children: card.footer } }, { type: 'span', props: { children: '01 / 01' } } ] } }
        ]
      }
    },
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=86400' } }
  );
}
