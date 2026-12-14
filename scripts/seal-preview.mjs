// Only use trusted self-contained demos. The inputs and output keys must stay outside the repository.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {randomBytes,createCipheriv} from 'node:crypto';
const [id,file]=process.argv.slice(2);
if(!/^(01|02)$/.test(id)||!file) throw Error('Usage: node scripts/seal-preview.mjs 01 /private/demo.html');
const data=readFileSync(file);
const key=randomBytes(32), iv=randomBytes(12);
const cipher=createCipheriv('aes-256-gcm',key,iv);
cipher.setAAD(Buffer.from(id));
const sealed=Buffer.concat([iv,cipher.update(data),cipher.final(),cipher.getAuthTag()]);
const dir=join(homedir(),'.config','article6','preview-links');
mkdirSync(dir,{recursive:true,mode:0o700});
const link=`https://websites.article6.org/preview/${id}#${key.toString('hex')}`;
writeFileSync(join(dir,`${id}-${Date.now()}.txt`),link,{flag:'wx',mode:0o600});
writeFileSync(new URL(`../src/sealed-${id}.json`,import.meta.url),JSON.stringify({blob:sealed.toString('base64')})+'\n');
