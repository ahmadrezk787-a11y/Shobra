window.addEventListener('load', async function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  await sleep(1800);
  let out = { collection: window.__HARNESS_COLLECTION };
  try { out.cards = document.querySelectorAll('#patientsCardsContainer > div').length; } catch (e) { out.cards = 'err:' + e.message; }
  try { out.patients = patients.length; } catch (e) { out.patients = 'err:' + e.message; }
  try { out.names = patients.map(p => p.name); } catch (e) {}
  try { out.debtShare = (document.getElementById('monthlyDocCashShare') || {}).innerText; } catch (e) {}
  const d = document.createElement('div'); d.id = 'smoke'; d.setAttribute('data-smoke', JSON.stringify(out)); document.body.appendChild(d);
});
