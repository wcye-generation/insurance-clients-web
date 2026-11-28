// Google Apps Script web app this wrapper embeds.
// If you ever create a NEW deployment (instead of editing the existing one), update this URL.
const APP_URL = 'https://script.google.com/macros/s/AKfycbyCx_dw38JjTAB8T5hhUicABo4IsaywVf7StIKtgVmp8t7dE7CxVA6TXM9ef_137OH6cA/exec';

// /?page=reports opens the reporting dashboard; anything else opens the client manager.
const page = new URLSearchParams(location.search).get('page');
const src = APP_URL + (page === 'reports' ? '?page=reports' : '');
const frame = document.getElementById('app');
frame.src = src;
document.title = page === 'reports' ? 'Insurance Reports' : 'Insurance Client Manager';
document.getElementById('direct').href = src;

// If the frame never loads (blocked network, etc.), offer a direct link.
let loaded = false;
frame.addEventListener('load', () => { loaded = true; });
setTimeout(() => { if (!loaded) document.getElementById('fallback').style.display = 'flex'; }, 15000);
