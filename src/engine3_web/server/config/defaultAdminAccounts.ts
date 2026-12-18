/**
 * Portable bootstrap accounts used by the SQLite seed. Passwords stay in the
 * database's normal salted scrypt format; the source does not store plaintext.
 */
export const DEFAULT_ADMIN_ACCOUNTS = [
  {
    username: 'akash',
    email: 'akash@gymverse.local',
    passwordHash:
      'scrypt$16384$8$1$bbde2c0a2bc2b1013e99a746c0d0bc89$c04b33bb0ab2032a2e761384e985f6cdb66c0d2d6f683149b436120c80da92f66fe8d273246cd43434fe928e690cf82389e2b737b8632357b1b64778cd74ef15',
  },
  {
    username: 'gaurav',
    email: 'gaurav@gymverse.local',
    passwordHash:
      'scrypt$16384$8$1$af81bd39fe540ddb76bb284e50f216be$b3e3c6fc0305587bd98693d482a4ecdd53856833536c5b0182900609ddda18dba9b2bdad31bccac184037aea578524761aa384b79491fd8dcf04ac3a932bafbb',
  },
  {
    username: 'niranjan',
    email: 'niranjan@gymverse.local',
    passwordHash:
      'scrypt$16384$8$1$4eb853dfed71055ba27a786a83fd8b6d$8524a3efa03dee32824292124f8d3c9255115e47239975d54dd95927f1c6bb891123cae90251bac752d69ac1106f6dcdb6ac9291be7d6cf283702d2093267f85',
  },
  {
    username: 'rishit',
    email: 'rishit@gymverse.local',
    passwordHash:
      'scrypt$16384$8$1$1641635c318447098629ff151368573e$e1b84e454547da1c67276a71700a260d4da618b691c2d9b6a4838db0421bdde02fbd7f591d34edf3a3cc1eaca81b4be600943ec0993f4e376e86e93326f74b35',
  },
] as const;

const ADMIN_EMAIL_BY_USERNAME = new Map<string, string>(
  DEFAULT_ADMIN_ACCOUNTS.map(({ username, email }) => [username, email])
);

export function resolveLoginEmail(identifier: string): string {
  const normalized = identifier.trim().toLowerCase();
  return ADMIN_EMAIL_BY_USERNAME.get(normalized) ?? normalized;
}
