import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import dotenv from 'dotenv';

const serverRoot = process.cwd();
const envPath = path.join(serverRoot, '.env');
const envExamplePath = path.join(serverRoot, '.env.example');
const mysqlArchiveDir = path.join(serverRoot, 'src/engine1_db/prisma', 'mysql-archive');
const mysqlEnvBackupPath = path.join(mysqlArchiveDir, '.env.mysql.backup');

const DEFAULT_ADDITIVE_SETTINGS: Array<[string, string]> = [
  ['COOKIE_SECURE', 'false'],
  ['SESSION_IDLE_MINUTES', '60'],
  ['SESSION_ABSOLUTE_HOURS', '24'],
  ['SESSION_REMEMBER_DAYS', '7'],
  ['ADMIN_SESSION_IDLE_MINUTES', '30'],
  ['ADMIN_SESSION_ABSOLUTE_HOURS', '8'],
  ['TRUSTED_ORIGINS', 'http://localhost:5173'],
  ['PAYMENT_MODE', 'sandbox'],
  ['PASSWORD_RESET_TTL_MINUTES', '15'],
  ['MAIL_MODE', 'disabled'],
];

function ensureSqliteDatabaseFile(): void {
  const databaseUrl = process.env.DATABASE_URL || 'file:./gymverse.db';
  if (!databaseUrl.startsWith('file:')) return;

  const rawPath = databaseUrl.slice('file:'.length).split(/[?#]/, 1)[0];
  if (!rawPath || rawPath === ':memory:') return;

  let dbPath = decodeURIComponent(rawPath);
  if (process.platform === 'win32') {
    dbPath = dbPath.replace(/^\/+([a-z]:\/)/i, '$1');
  }
  const resolvedPath = path.isAbsolute(dbPath)
    ? dbPath
    : path.resolve(serverRoot, 'src/engine1_db/prisma', dbPath);

  fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  fs.closeSync(fs.openSync(resolvedPath, 'a'));
}

function ensureAndMergeEnvFile(): void {
  if (!fs.existsSync(envPath)) {
    if (!fs.existsSync(envExamplePath)) {
      throw new Error(`Missing template file: ${envExamplePath}`);
    }
    fs.copyFileSync(envExamplePath, envPath);
    console.log('📝 Created .env from .env.example (fill optional SMTP secrets privately).');
    return;
  }

  let content = fs.readFileSync(envPath, 'utf8');
  let changed = false;

  // Preserve original MySQL config separately if DATABASE_URL still points to MySQL
  const dbLineMatch = /^DATABASE_URL\s*=\s*["']?(mysql:\/\/[^\r\n"']+)["']?/m.exec(content);
  if (dbLineMatch) {
    fs.mkdirSync(mysqlArchiveDir, { recursive: true });
    if (!fs.existsSync(mysqlEnvBackupPath)) {
      fs.copyFileSync(envPath, mysqlEnvBackupPath);
    }
    content = content.replace(
      /^DATABASE_URL\s*=.*$/m,
      '# Preserved original MySQL DATABASE_URL in src/engine1_db/prisma/mysql-archive/.env.mysql.backup\nDATABASE_URL="file:./gymverse.db"'
    );
    changed = true;
    console.log('🗄️  Archived previous MySQL .env to src/engine1_db/prisma/mysql-archive/.env.mysql.backup and switched DATABASE_URL to SQLite (file:./gymverse.db).');
  }

  // Merge missing section 4/5 configuration keys once without overwriting any existing settings/secrets
  const additions: string[] = [];
  for (const [key, defaultVal] of DEFAULT_ADDITIVE_SETTINGS) {
    const keyRegex = new RegExp(`^\\s*${key}\\s*=`, 'm');
    if (!keyRegex.test(content)) {
      additions.push(`${key}=${defaultVal}`);
    }
  }

  if (additions.length > 0) {
    const mailComments = content.includes('SMTP_HOST=')
      ? ''
      : [
          '',
          '# --- Optional Gmail SMTP (set MAIL_MODE=smtp and fill SMTP_PASS privately using an App Password) ---',
          '# SMTP_HOST=smtp.gmail.com',
          '# SMTP_PORT=587',
          '# SMTP_SECURE=false',
          '# SMTP_REQUIRE_TLS=true',
          '# SMTP_USER=your-sender@gmail.com',
          '# SMTP_PASS=',
          '# EMAIL_FROM="GymVerse 3D <your-sender@gmail.com>"',
          '',
          '# --- Optional Local Mailpit Testing (dev only, loopback 127.0.0.1) ---',
          '# MAIL_MODE=mailpit',
          '# SMTP_HOST=127.0.0.1',
          '# SMTP_PORT=1025',
          '# SMTP_SECURE=false',
          '# SMTP_REQUIRE_TLS=false',
        ].join('\n');

    content = `${content.trimEnd()}\n\n# Added by GymVerse SQLite & Security setup (existing secrets preserved)\n${additions.join('\n')}${mailComments}\n`;
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(envPath, content, 'utf8');
    console.log('📝 Merged missing SQLite/session/mail configuration keys into .env (existing secrets preserved).');
  } else {
    console.log('📝 Preserved existing .env (all keys present, no secrets modified).');
  }
}

async function main(): Promise<void> {
  ensureAndMergeEnvFile();
  dotenv.config({ path: envPath, override: true });

  if (!process.env.DATABASE_URL || !process.env.DATABASE_URL.startsWith('file:')) {
    process.env.DATABASE_URL = 'file:./gymverse.db';
  }

  ensureSqliteDatabaseFile();

  const execOpts = {
    cwd: serverRoot,
    stdio: 'inherit' as const,
    env: process.env,
  };

  console.log('⚙️ Generating Prisma Client...');
  execSync('pnpm exec prisma generate', execOpts);

  console.log('🗄️ Applying pending SQLite migrations (preserving existing data)...');
  execSync('pnpm exec prisma migrate deploy', execOpts);

  console.log('🌱 Seeding missing catalog records cleanly...');
  execSync('pnpm run db:seed', execOpts);

  console.log('✅ GymVerse SQLite setup complete!');
}

main().catch((err) => {
  console.error('❌ Setup failed:', err?.message || err);
  process.exit(1);
});
