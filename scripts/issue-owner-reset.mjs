// Run manually from the authenticated hosting terminal with the site's --env-file.
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
import { issueOwnerReset } from './owner-reset.mjs';
if (!process.env.PAW_DATA_DIR || !process.env.PAW_OWNER_EMAIL) throw Error('Load the PAW runtime environment first.');
if (process.env.PAW_OWNER_PASSWORD) throw Error('Update PAW_OWNER_PASSWORD in Hostinger environment and redeploy.');
const db = new DatabaseSync(join(process.env.PAW_DATA_DIR,'paw.sqlite'));
db.exec('PRAGMA busy_timeout=10000');
try {
  const grant = issueOwnerReset(db,process.env.PAW_OWNER_EMAIL);
  console.log('OWNER PASSWORD RESET — PRIVATE; DO NOT SHARE IN CHAT');
  console.log('Owner email:',grant.email);
  console.log('One-time reset code:',grant.token);
  console.log('Expires:',new Date(grant.expiresAt).toISOString());
  console.log('Open:',new URL('/owner-reset',process.env.PAW_PUBLIC_ORIGIN).href);
  console.log('The existing password stays unchanged until you submit the reset form.');
} finally {db.close();}
