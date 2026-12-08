// node app/build.js → ../app.html  (screens/NN.html 을 순서대로 합침. 각 파일: <style>…</style> + <section class="scr" data-id="NN" data-label="…">…</section> + 선택적 <script>…</script>)
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'screens');
const files=fs.readdirSync(dir).filter(f=>/^\d+.*\.html$/.test(f)).sort();
let styles='',screens='',scripts='';
for(const f of files){
  let t=fs.readFileSync(path.join(dir,f),'utf8');
  t=t.replace(/<style[^>]*>([\s\S]*?)<\/style>/g,(_,c)=>{styles+=`/* ${f} */\n${c}\n`;return''});
  t=t.replace(/<script[^>]*>([\s\S]*?)<\/script>/g,(_,c)=>{scripts+=`/* ${f} */\n(function(){${c}})();\n`;return''});
  screens+=`<!-- ${f} -->\n${t.trim()}\n`;
}
let shell=fs.readFileSync(path.join(__dirname,'shell.html'),'utf8');
shell=shell.replace('<!--STYLES-->',()=>`<style>\n${styles}</style>`).replace('<!--SCREENS-->',()=>screens).replace('<!--SCRIPTS-->',()=>`<script>\n${scripts}</script>`);
fs.writeFileSync(path.join(__dirname,'..','app.html'),shell);
console.log('built',files.length,'screens');
