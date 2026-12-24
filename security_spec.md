# Security Specification for Xianxia Overmortal Firestore Rules

## 1. Data Invariants
- Each user can only read and write their own UserProfile document at `/users/{userId}` where `userId == request.auth.uid`.
- Each cultivator save state at `/cultivators/{cultivatorId}` must have `userId == request.auth.uid`.
- Unauthenticated requests are completely denied access.
- Document IDs must conform to alphanumeric characters and length limits.

## 2. Dirty Dozen Test Cases
1. Spoofed User ID on creation (attempting to write with another user's UID). Result: PERMISSION_DENIED.
2. Unauthenticated reads to `/users/{userId}`. Result: PERMISSION_DENIED.
3. Reading another cultivator's private save state. Result: PERMISSION_DENIED.
4. Overwriting another user's cultivator profile. Result: PERMISSION_DENIED.
5. Injected 1MB junk ID field into `/cultivators/{cultivatorId}`. Result: PERMISSION_DENIED.
6. Non-owner listing `/cultivators`. Result: PERMISSION_DENIED.
7. Attempting to modify immutable owner UID on existing cultivator document. Result: PERMISSION_DENIED.
8. Malformed data payload without required schema properties. Result: PERMISSION_DENIED.
9. Writing ghost fields outside whitelist. Result: PERMISSION_DENIED.
10. Deleting someone else's cultivator record. Result: PERMISSION_DENIED.
11. Bypassing client-side filters on list queries. Result: PERMISSION_DENIED.
12. Unverified email writing protected game records if verification is enforced. Result: PERMISSION_DENIED.
