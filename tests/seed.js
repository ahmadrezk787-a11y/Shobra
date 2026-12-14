
// بيانات عرض تجريبية للاختبارات: أسماء وهمية وأرقام مالية صغيرة. مفيش أي بيانات عيادة حقيقية هنا.
(function () {
  const COLL = window.__HARNESS_COLLECTION || 'clinic';
  const UID = window.__HARNESS_UID || 'demo-uid';
  const s = window.__mock.store;
  s[COLL + '/patients_' + UID] = { patientsList: [
    { name: 'سيد كامل', age: '46', date: '2026-11-05', type: 'مريض جديد', proc: 'تركيبات / تيجان', totalCost: 6000, paidAmount: 3000, debt: 3000, notes: '',
      visits: [
        { date: '2026-11-05', proc: 'تركيبات / تيجان', totalCost: 4000, paidAmount: 2000, dentalChart: { 16: 'filled' } },
        { date: '2026-11-20', proc: 'حشو عصب', totalCost: 2000, paidAmount: 1000, dentalChart: {} }
      ] },
    { name: 'منى عبد الرحمن', age: '34', date: '2026-09-14', type: 'مريض قديم', proc: 'حشو عادي', totalCost: 900, paidAmount: 400, debt: 500, notes: '',
      visits: [ { date: '2026-09-14', proc: 'حشو عادي', totalCost: 900, paidAmount: 400, dentalChart: {} } ] },
    { name: 'هدى فتحي', age: '30', date: '2026-11-21', type: 'مريض قديم', proc: 'تنظيف وتلميع', totalCost: 700, paidAmount: 700, debt: 0, notes: '',
      visits: [ { date: '2026-11-21', proc: 'تنظيف وتلميع', totalCost: 700, paidAmount: 700, dentalChart: {} } ] }
  ] };
  s[COLL + '/inventory_' + UID] = {
    purchasesList: [ { date: '2026-11-10', name: 'قفازات', qty: 5, cost: 250 } ],
    shortagesList: [ { name: 'بنج', note: 'خلص', date: '2026-11-12' } ],
    appointmentsList: [ { name: 'سيد كامل', date: '2026-12-20', time: '17:30', notes: 'متابعة', addedAt: 1 } ]
  };
})();
