// Product glyphs in a 24-unit grid.
window.products = Object.create(null);
window.drawIcon = (() => {
const paths={
 check:'M5 12l4 4L19 6',close:'M6 6l12 12M18 6 6 18',plus:'M5 12h14M12 5v14',minus:'M5 12h14',search:'M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0M16 16l6 6',down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',arrow:'M4 12h16m-7-7 7 7-7 7',send:'M21 3 3 10l8 3 3 8 7-18Zm0 0L11 13',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 6 0 1 1 16 0',users:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a7 5 0 1 1 14 0M16 4q7 3 0 8M18 15q4 1 4 5',
 image:'M3 3h18v18H3ZM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',bolt:'m14 2-11 12h8l-1 8 11-13h-8l1-7Z',
 spark:'M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v5m-2.5-2.5h5M19 17v4m-2-2h4',
 sliders:'M3 6h5m4 0h9M3 12h10m4 0h4M3 18h4m4 0h10M8 4v4h4V4ZM13 10v4h4v-4ZM7 16v4h4v-4Z',
 chart:'M3 3v18h18M8 16v-4m5 4V5m5 11V9',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 calendar:'M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2',
 filter:'M2 4h20l-8 9v6l-4 2v-8Z',
 settings:'M9 3h6l.8 2.9L19 6l3 5-2 2.4.4 3.1-4 3.7-3.2-.9-2.9 1.9-5.2-2-.1-3.3L2 14V9l3-1 1-3.5ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 star:'m12 2 3 6.5 7 .9-5.1 5 .9 7L12 18l-6 3.4 1-7-5-5 7-.9Z',
 heart:'M12 21 3.5 12C-2 5 7 0 12 6c5-6 14-1 8.5 6Z',pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 12l3 3 5-6',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
 checkCircle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',
 alert:'M12 3 1 21h22ZM12 10v4m0 3v.3',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.3',
 refresh:'M3 4v6h6M3 10a9 9 0 1 1 1.5 7',edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
 link:'M10 14a5 5 0 0 1 0-7l4-4a5 5 0 0 1 7 7l-3 3M14 10a5 5 0 0 1 0 7l-4 4a5 5 0 0 1-7-7l3-3',
 copy:'M8 8h13v13H8ZM4 16H3V3h13v1',trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 home:'M2 11 12 3l10 8M5 10v11h5v-7h4v7h5V10',more:'M5 12h.2M12 12h.2M19 12h.2',
 file:'M5 2h10l5 5v15H5ZM14 3v6h5M9 13h7m-7 4h4',
 cart:'M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 0-2 0 1 1 0 1 0 2 0M19 20a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
 tag:'M3 3h9l10 10-9 9L3 12ZM9 8a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
 layers:'m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 list:'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13',
 database:'M21 6a9 3 0 1 0-18 0 9 3 0 1 0 18 0M3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
 dollar:'M12 2v20M17 7q-1-2-5-2c-7 0-7 7 0 7s7 7 0 7q-4 0-6-2',
 card:'M2 5h20v14H2ZM2 10h20M6 15h3',bag:'M5 7h14l2 14H3ZM8 9V6a4 4 0 0 1 8 0v3',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20Z',
 mail:'M2 5h20v14H2ZM3 6l9 7 9-7',message:'M3 4h18v13H9l-6 4ZM8 9h8m-8 4h5',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l6 6M7 10h6m-3-3v6',
 upload:'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',download:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
 bell:'M4 17h16l-2-3V9a6 6 0 1 0-12 0v5ZM10 21h4',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
 trophy:'M6 3h12q0 12-6 12T6 3ZM6 6H2q0 6 6 6m10-6h4q0 6-6 6M12 15v6m-5 0h10',
 bookmark:'M5 3h14v19l-7-5-7 5Z'
};
return (name,size=18)=>'<svg class="glyph" aria-hidden="true" style="width:'+size+'px;height:'+size+'px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(name==='more'?3.6:1.8)+'"><path d="'+(paths[name]||paths.info)+'"/></svg>';
})();
