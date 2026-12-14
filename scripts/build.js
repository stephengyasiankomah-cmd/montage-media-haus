const fs=require('node:fs');const path=require('node:path');
const root=process.cwd(),out=path.join(root,'dist');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const excluded=new Set(['.git','.vercel','node_modules','dist','scripts','supabase','README.md','.env.example','package.json','vercel.json']);
for(const name of fs.readdirSync(root)){if(excluded.has(name)||name.startsWith('.'))continue;fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true});}
const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||'';
const key=process.env.SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||'';
const config='window.MMH_CONFIG='+JSON.stringify({supabaseUrl:url,supabaseAnonKey:key})+';\n';
fs.writeFileSync(path.join(out,'assets/js/config.js'),config);
console.log('Static HTML site prepared in dist. Supabase URL configured:',Boolean(url),'public anon key configured:',Boolean(key));