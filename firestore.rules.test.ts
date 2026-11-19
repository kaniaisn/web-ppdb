// Security assertion matrix for PPDB Rumah Qur'an Temi Firestore Rules
// Covers the 12 adversarial "Dirty Dozen" cases documented in security_spec.md.

export const DIRTY_DOZEN_CASES = [
  { id: 1, target: '/registrations', op: 'list', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 2, target: '/registrations/reg_1', op: 'get', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 3, target: '/registrations/reg_1/documents/kk', op: 'get', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 4, target: '/registration_status', op: 'list', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 5, target: '/registrations/reg_1', op: 'create', payload: { status: 'Diterima' }, expected: 'PERMISSION_DENIED' },
  { id: 6, target: '/registrations/reg_1', op: 'create', payload: { isVerified: true }, expected: 'PERMISSION_DENIED' },
  { id: 7, target: '/registrations/reg_1', op: 'create', payload: { jenjang: 'SMA' }, expected: 'PERMISSION_DENIED' },
  { id: 8, target: '/registrations/reg_1', op: 'create', payload: { createdAt: '2020-01-01T00:00:00Z' }, expected: 'PERMISSION_DENIED' },
  { id: 9, target: '/registrations/orphan/documents/kk', op: 'create', batchWithoutParent: true, expected: 'PERMISSION_DENIED' },
  { id: 10, target: '/site_settings/main', op: 'update', auth: null, expected: 'PERMISSION_DENIED' },
  { id: 11, target: '/registrations/reg_1', op: 'update', auth: { email: 'kaniaisnaeni723@gmail.com', email_verified: false }, expected: 'PERMISSION_DENIED' },
  { id: 12, target: '/admins/attacker', op: 'create', auth: { uid: 'attacker', email_verified: true }, expected: 'PERMISSION_DENIED' }
];
