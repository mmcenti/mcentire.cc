import { ImageResponse } from '@vercel/og';

export const prerender = false;

export function GET() {
  return new ImageResponse(
    {
      type: 'div',
      props: {
        style: { width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#3A4D3F', color: '#F4F5F7', padding: '58px 68px', fontFamily: 'sans-serif' },
        children: [
          { type: 'div', props: { style: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #aebdb2', paddingBottom: '22px', fontSize: '20px', letterSpacing: '2px' }, children: [ { type: 'span', props: { children: 'MCENTIRE.CC / ENGINEERING' } }, { type: 'span', props: { children: 'GREENVILLE, SC' } } ] } },
          { type: 'div', props: { style: { display: 'flex', flexDirection: 'column' }, children: [
            { type: 'div', props: { style: { fontSize: '86px', fontWeight: 700, letterSpacing: '-4px', lineHeight: 1 }, children: 'Morgan McEntire.' } },
            { type: 'div', props: { style: { marginTop: '30px', fontSize: '29px', lineHeight: 1.4, maxWidth: '900px' }, children: 'Staff & Lead Backend Engineer — Go, GraphQL, and distributed platform infrastructure.' } }
          ] } },
          { type: 'div', props: { style: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #aebdb2', paddingTop: '22px', fontSize: '20px', letterSpacing: '1px' }, children: [ { type: 'span', props: { children: 'BACKEND / PLATFORM / SYSTEMS' } }, { type: 'span', props: { children: '01 / 01' } } ] } }
        ]
      }
    },
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=86400' } }
  );
}
