const paths = {
  book:'M12 6c-3-2.4-7-2.6-10-1.5v14c3-1 7-.9 10 1.6 3-2.5 7-2.6 10-1.6v-14C19 3.4 15 3.6 12 6Zm0 0v14',
  practice:'M6.5 4.5l-2 2a1.5 1.5 0 0 0 0 2l2 2 4-4-2-2a1.5 1.5 0 0 0-2 0Zm9 9 4 4M7 17l10-10M5 12l7 7M3 14l7 7M1.7 19.2l3.1 3.1M12 5l7 7M14 3l7 7M19.2 1.7l3.1 3.1',
  cards:'M4 16 2.5 6a2 2 0 0 1 1.7-2.3L15 2m-5 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm5 4v6m-3-3h6',
  chart:'M3 19v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm7 0V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Zm7 0V9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Z',
  settings:'M9.5 3 10 2h4l.8 2.4 2.1 1.2 2.4-.4 2 3.6-1.6 1.9v2.6l1.6 1.9-2 3.6-2.4-.4-2.1 1.2L14 22h-4l-.8-2.4-2.1-1.2-2.4.4-2-3.6 1.6-1.9v-2.6L2.7 8.8l2-3.6 2.4.4 2.1-1.2Zm6 9a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
  down:'m6 9 6 6 6-6', next:'m9 5 7 7-7 7', back:'m15 5-7 7 7 7',
  arrow:'M4 12h16m-7-7 7 7-7 7', x:'m6 6 12 12M6 18 18 6', check:'m4 12 5 5L20 6',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-6v6l4 2',
  sound:'M11 4 6 9H2v6h4l5 5ZM15 9q3 3 0 6m3-9q6 6 0 12',
  keys:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 4h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15.5h6',
  pen:'m4 16 12-12q2-2 4 0t0 4L8 20l-5 1Zm10-10 4 4',
  goal:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m-1 1V4l4-3v3h3l-4 3Z',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.1 4.8-3M14 9c1.5-2 2.5-3 4-3h3m-3-3 3 3-3 3',
  talk:'M21 12a9 9 0 0 1-13 8l-6 1.2 1.5-5.7A9 9 0 1 1 21 12ZM8 10h8m-8 4h5',
  mark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4Z',
  hint:'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8Zm0 4h6',
  refresh:'M4 10a8 8 0 1 1 2 8M3 4v7h7', minus:'M5 12h14', plus:'M5 12h14M12 5v14'
};
function icon(name, size = 20) {
  const special = {
    play: '<path d="M6 4Q6 1 9 3L21 10.4Q23.6 12 21 13.6L9 21Q6 23 6 20Z" fill="currentColor" stroke="none"/>',
    fire: '<g stroke="none"><path d="M12 .3c1 5-7 7-5 13q-2.8-1-2-6C-4 21 11 27 18 21c5-4 4-10 1-13 0 1-1 3-2 3 1-5-2-9-5-10.7" fill="#ff733e"/><path d="M12 11c.2 3-4 4-4 7a4.5 4.5 0 0 0 9 0c0-3-3-4-5-7" fill="#ffca45"/></g>',
    level: '<path stroke-width="3.6" d="M4 19v-4.5m7 4.5V10m7 9V5"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${special[name] || '<path d="' + paths[name] + '"/>'}</svg>`;
}
function flag(code){
  const art = {
    ja:'<circle cx="15" cy="10" r="6" fill="#db1639"/>',
    it:'<path fill="#0a955d" d="M0 0h10v20H0z"/><path fill="#dc3540" d="M20 0h10v20H20z"/>',
    fr:'<path fill="#16377e" d="M0 0h10v20H0z"/><path fill="#eb3344" d="M20 0h10v20H20z"/>',
    es:'<path fill="#d31830" d="M0 0h30v20H0z"/><path fill="#ffce24" d="M0 5h30v10H0z"/><path fill="#b22c38" d="M7 8h4v3q-2 3-4 0z"/>',
    ko:'<circle cx="15" cy="10" r="5.5" fill="#d22344"/><path fill="#16529a" d="M10 8a2.7 2.7 0 0 0 5 2 2.7 2.7 0 0 1 5 2 5.4 5.4 0 1 1-10-4"/><path stroke="#172433" stroke-width="2" d="m8 3-3 4m17-4 3 4M5 13l3 4m17-4-3 4"/>',
    zh:'<path fill="#df3034" d="M0 0h30v20H0z"/><path fill="#ffd441" d="m6 2 1.2 3H10L8 7l.5 3L6 8 3 10l1-3-2-2h3Z"/><path fill="none" stroke="#ffd441" stroke-width="1.8" stroke-linecap="round" d="M12 2h.1m2 3h.1m0 3h.1M12 11h.1"/>'
  };
  return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">' + art[code] + '</svg>';
}
