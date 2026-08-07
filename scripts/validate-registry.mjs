import fs from "node:fs"; import path from "node:path";
const root=process.cwd(); const data=JSON.parse(fs.readFileSync(path.join(root,"registry.json"),"utf8")); let failed=false;
for(const group of [data.components,data.patterns]) for(const [name,item] of Object.entries(group)){if(!fs.existsSync(path.join(root,item.path))){console.error(`${name}: missing ${item.path}`);failed=true;}}
if(failed)process.exit(1); console.log("Design registry OK");
