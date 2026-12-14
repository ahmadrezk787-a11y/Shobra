// بيانات عرض تجريبية: أسماء وهمية، ومبالغ صغيرة، عشان نورّي ٤٠٪ جنب ١٠٠٪.
(function () {
  const COLL = window.__HARNESS_COLLECTION || 'shubra_clinic';
  const UID = window.__HARNESS_UID || 'demo-uid';
  const s = window.__mock.store;
  s[COLL + '/patients_' + UID] = { patientsList: [
    { name: 'سيد كامل', age: '46', date: '2026-12-14', type: 'مريض جديد', proc: 'حشو عادي', totalCost: 1000, paidAmount: 1000, debt: 0, notes: '',
      visits: [ { date: '2026-12-14', proc: 'حشو عادي', totalCost: 1000, paidAmount: 1000, dentalChart: { 16: 'filled' } } ] },
    { name: 'منى عبد الرحمن', age: '34', date: '2026-12-12', type: 'مريض قديم', proc: 'خلع', totalCost: 400, paidAmount: 400, debt: 0, notes: '',
      visits: [ { date: '2026-12-12', proc: 'خلع', totalCost: 400, paidAmount: 400, doctorFull: true, dentalChart: {} } ] },
    { name: 'هدى فتحي', age: '30', date: '2026-11-21', type: 'مريض قديم', proc: 'تنظيف وتلميع', totalCost: 700, paidAmount: 200, debt: 500, notes: '',
      visits: [ { date: '2026-11-21', proc: 'تنظيف وتلميع', totalCost: 700, paidAmount: 200, dentalChart: {} } ] }
  ] };
  s[COLL + '/inventory_' + UID] = { purchasesList: [], shortagesList: [], appointmentsList: [] };
})();
