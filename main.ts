import fs from"node:fs";let s=fs.readFileSync(process.argv[2]??0,"utf8");s=s.replace(/[a-z]/gi,c=>c<="Z"?c.toLowerCase():c.toUpperCase());if(!s.endsWith("\n"))s+="\n";process.stdout.write(s)
