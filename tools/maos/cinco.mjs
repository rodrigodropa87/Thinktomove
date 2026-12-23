// Passa as mãos publicadas para 5 opções com conta. Pode rodar de novo: só mexe no que ainda não foi convertido.
import fs from "fs";import { cinco } from "../../maos/cinco.js";
const R=new URL("../../maos/",import.meta.url).pathname,fora=new Set(Object.values(JSON.parse(/DSF_IDS=(\{.*?\})/.exec(fs.readFileSync(R+"prova.html","utf8"))[1])).flat());let n=0;
for(const {id} of JSON.parse(fs.readFileSync(R+"lista.json"))){if(/^curso/.test(id)||fora.has(id)||!fs.existsSync(R+id+".json"))continue;const t=fs.readFileSync(R+id+".json","utf8"),h=JSON.parse(t),a=JSON.stringify(h);cinco(h);if(JSON.stringify(h)===a)continue;fs.writeFileSync(R+id+".json",/^\{\n/.test(t)?JSON.stringify(h,null,1):JSON.stringify(h));n++;}
console.log("convertidas",n);
