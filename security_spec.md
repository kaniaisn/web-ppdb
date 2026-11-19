# Security Specification — PPDB Rumah Qur'an Temi

## 1. Data Invariants
1. **PII Isolation**: `/registrations/{registrationId}` and `/registrations/{registrationId}/documents/{docType}` contain sensitive family PII (NIK/KK/KTP/phone/address) and may NEVER be read or listed by unauthenticated or non-admin users.
2. **Public Status Lookup Without PII**: `/registration_status/{registrationNumber}` exposes only masked name, jenjang, status, and admin note, and permits `get` by exact `registrationNumber` only (`allow list: if false` prevents scraping).
3. **Atomic Registration Creation**: Creating a registration, its 4 documents (`kk`, `akta`, `ktp`, `foto`), and its `/registration_status/{registrationNumber}` entry must execute atomically in a single `writeBatch`, verified with `existsAfter(...)`.
4. **Initial Status & Timestamp Integrity**: Unauthenticated registration creations must enforce `status == 'Pendaftaran Baru'`, `catatanAdmin == ''`, and `createdAt == request.time`, `updatedAt == request.time`.
5. **Verified Admin Gate**: Admin privileges require `request.auth != null && request.auth.token.email_verified == true` and matching either the owner email (`kaniaisnaeni723@gmail.com`) or an explicit document in `/admins/$(request.auth.uid)`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/registrations` -> DENIED (PII protection).
2. Unauthenticated `get` on `/registrations/{id}` -> DENIED (PII protection).
3. Unauthenticated `get` on `/registrations/{id}/documents/kk` -> DENIED (Document PII protection).
4. Unauthenticated `list` on `/registration_status` -> DENIED (anti-scraping).
5. Registration `create` with spoofed `status: 'Diterima'` -> DENIED.
6. Registration `create` with shadow ghost field `isVerified: true` -> DENIED (`hasOnly` check).
7. Registration `create` with invalid `jenjang: 'SMA'` -> DENIED.
8. Registration `create` with client-forged past `createdAt` (`!= request.time`) -> DENIED.
9. Orphaned `documents/{docType}` `create` without parent `registrations/{id}` in the same batch -> DENIED (`existsAfter` check).
10. Unauthenticated `write` to `/site_settings/main` or `/gallery/{id}` -> DENIED.
11. Unverified email (`email_verified: false`) attempting admin `update` on `/registrations/{id}` -> DENIED.
12. Non-admin signed-in user attempting to create `/admins/{uid}` self-privilege escalation -> DENIED.
