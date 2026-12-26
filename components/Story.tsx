'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, type CSSProperties } from 'react';
import { MENU, usd } from '@/lib/menu';
import { AddButton } from './Bag';

const NEAR: Record<string, [string, string]> = { straw: ['strawberry', 'leaf'], cocoa: ['caramel', 'hazelnut'], pista: ['pistachio', 'leaf'], lemon: ['lemon', 'leaf'], berry: ['blueberry', 'blueberry'] };
const STEPS = [
  { at: .55, from: 1.05, to: 2.12, light: '#FFF6E8', deep: '#F0CFA2', word: '#FFE9CB', ink: '#4A2208', big: 'REST', n: 'Rest it.', p: 'Eighteen hours in the cold. That is where the chew comes from.' },
  { at: 2.0, from: 2.5, to: 3.32, light: '#FFC35A', deep: '#F0861E', word: '#FFD385', ink: '#3E1600', big: 'FRY', n: 'Fry it.', p: 'Ninety seconds a side, until there is a pale stripe all the way round.' },
  { at: 3.2, from: 3.7, to: 4.52, light: '#FF86AC', deep: '#E8215F', word: '#FF9DBC', ink: '#FFFFFF', big: 'DIP', n: 'Dip it.', p: 'One slow dip while it is still warm, so the glaze sets thin and glossy.' },
  { at: 4.4, from: 4.9, to: 5.75, light: '#FFE372', deep: '#FFB01F', word: '#FFF1AE', ink: '#4B2A00', big: 'DRESS', n: 'Dress it.', p: 'Toppings go on by hand. Nobody here has ever used just a pinch.' },
];
const bg = (a: string, b: string) => ({ background: `radial-gradient(circle at 50% 46%, ${a} 0%, ${b} 74%)` });

export default function Story() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => { let end = () => {}, gone = false; import('@/scene/main').then((m) => { if (!gone) end = m.mount(root.current!); }); return () => { gone = true; end(); }; }, []);
  return (
    <section className="story" ref={root}>
      <div className="story-pin">
        <h1 className="sr">Rondoh: glazed rings made fresh every morning</h1>
        {MENU.map((f, i) => <div key={f.id} className="face" data-face={f.id} style={{ ...bg(f.light, f.deep), visibility: i ? 'hidden' : undefined }}><p className="big" style={{ color: f.word, '--n': f.words[0].length } as CSSProperties} aria-hidden="true"><span>{f.words[0]}</span><span>{f.words[1]}</span></p></div>)}
        {STEPS.map((s) => <div key={s.big} className="face step" data-wash={s.at} style={bg(s.light, s.deep)}><p className="big one" style={{ color: s.word }} aria-hidden="true"><span>{s.big}</span></p></div>)}
        <div className="face step" data-wash="5.6" style={{ background: '#FFF3E4' }}>
          <div className="shelf">
            <div className="panel intro"><h2>Meet<br />the rings.</h2><p>Five flavors, every day, until they run out.</p></div>
            {MENU.map((f) => <article className="panel" key={f.id} style={{ ...bg(f.light, f.deep), color: f.ink }}><h3 style={{ color: f.word, '--n': f.words[0].length } as CSSProperties}>{f.words[0]}<br />{f.words[1]}</h3><i className="shade" /><div><p><b>{f.name}</b>{f.contains}</p><AddButton id={f.id} short /></div></article>)}
          </div>
        </div>
        <div className="stage" aria-hidden="true" />
        {MENU.flatMap((f, i) => NEAR[f.id].map((k, j) => <img key={f.id + j} className={'near n' + j} data-near={f.id} src={`/img/near-${k}.webp`} alt="" style={{ opacity: i ? 0 : 1 }} />))}
        {MENU.map((f, i) => <div className="tale" key={f.id} data-tale={f.id} style={{ color: f.ink, visibility: i ? 'hidden' : undefined }}><h2>{f.line[0]}<br />{f.line[1]}</h2><p>{f.about}</p><AddButton id={f.id} /><span className="sr">{usd(f.price)}</span></div>)}
        <div className="arrows"><span data-num>1 / 5</span><button type="button" data-go="-1" aria-label="Previous flavor"><svg viewBox="0 0 24 24"><path d="M20 12H5m7-7-7 7 7 7" /></svg></button><button type="button" data-go="1" aria-label="Next flavor"><svg viewBox="0 0 24 24"><path d="M4 12h15m-7-7 7 7-7 7" /></svg></button></div>
        {STEPS.map((s) => <div className="tale how" key={s.big} data-from={s.from} data-to={s.to} style={{ color: s.ink }}><h2>{s.n}</h2><p>{s.p}</p></div>)}
      </div>
    </section>
  );
}
