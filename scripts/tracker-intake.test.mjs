import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
const require = createRequire(import.meta.url);
const cache = join(process.cwd(),"node_modules",".cache");
mkdirSync(cache,{recursive:true});
const out = mkdtempSync(join(cache,"tracker-tests-"));
after(()=>rmSync(out,{recursive:true,force:true}));
execFileSync(process.execPath,[require.resolve("typescript/bin/tsc"),"--target","es2017","--module","commonjs","--esModuleInterop","--skipLibCheck","--strict","--outDir",out,"src/app/admin-login/model.ts","src/app/admin-login/intake.ts"],{stdio:"inherit"});
const {planIntake, findDuplicateLead} = require(join(out,"intake.js"));
const {campaignProgress,dailyAction,isSuppressed,salesProgress} = require(join(out,"model.js"));
const lead=(overrides={})=>({id:randomUUID(),version:1,name:"Demo Hotel",market:"UK",segment:"Hotel",url:"https://example.com/rooms",contact:"info@example.com",research:"Original research",grade:"A",draft:"Draft",stage:"Contacted",next:"Follow up",due:"2026-12-25",history:[{date:"2026-12-20",action:"First contact",channel:"Email",note:"Sent",stage:"Contacted"}],...overrides});
const plan=(rows, existing=[])=>planIntake(rows,existing,randomUUID);

test("existing and within-batch duplicates are skipped; old records unchanged",()=>{
 const existing=lead(); const original=JSON.stringify(existing);
 const r=plan([{name:"Renamed Demo",url:"https://www.example.com/contact"},{name:"Second Hotel",email:"hello@second.example"},{name:"Second copy",email:"HELLO@SECOND.EXAMPLE"},{name:"demo HOTEL"}], [existing]);
 assert.deepEqual(r.results.map(x=>x.state),["duplicate","new","duplicate","duplicate"]);
 assert.equal(r.created.length,1);assert.equal(JSON.stringify(existing),original);assert.equal(r.created[0].stage,"Review");assert.equal(r.created[0].decision,"Unreviewed");
});
test("legacy import maps research and draft but cannot claim outreach occurred",()=>{
 const r=plan([{name:"Legacy Hotel",seg:"Hotel",market:"UK",role:"Owner",ref:"Business listing",fact:"Evidence",msg:"Draft",status:"Won",step:"Check"}]);
 assert.equal(r.created[0].segment,"Hotel");assert.equal(r.created[0].research,"Evidence");assert.equal(r.created[0].draft,"Draft");assert.deepEqual(r.created[0].history,[]);assert.equal(r.created[0].stage,"Review");
});
test("suppression is retained and wins over conflicting duplicate matches",()=>{
 const existing=[lead({stage:"Do not contact"}),lead({name:"Other",url:"https://other.example",contact:"other@example.com"})];
 const r=plan([{name:"Demo Hotel",url:"https://other.example"},{name:"Suppressed import",stage:"Do not contact"}],existing);
 assert.equal(r.results[0].state,"suppressed");assert.equal(r.created.length,1);assert.ok(isSuppressed(r.created[0]));assert.equal(dailyAction(r.created[0],"2026-12-25"),"");
 assert.equal(findDuplicateLead({name:"Demo Hotel",url:"",contact:""},existing).stage,"Do not contact");
});
test("invalid records are rejected and common professional-network profiles remain distinct",()=>{
 const r=plan([{name:"Bad URL",url:"javascript:alert(1)"},{name:"Bad email",email:"not-an-email"},{name:"Profile one",url:"https://uk.linkedin.com/in/one"},{name:"Profile two",url:"https://linkedin.com/in/two"},{name:"Duplicate profile",url:"https://www.linkedin.com/in/one/"}]);
 assert.deepEqual(r.results.map(x=>x.state),["invalid","invalid","new","new","duplicate"]);
});
test("today queue excludes on-hold, won, closed, suppressed and future leads",()=>{
 const day="2026-12-25";
 assert.equal(dailyAction(lead({stage:"Ready",decision:"Approved",due:""}),day),"Prepare first contact");
 assert.equal(dailyAction(lead({stage:"Review",decision:"Unreviewed",due:""}),day),"Review eligibility");
 assert.equal(dailyAction(lead({decision:"Approved"}),day),"Follow up");
 for(const stage of ["On hold","Won","Closed","Do not contact"])assert.equal(dailyAction(lead({stage,decision:"Approved"}),day),"");
 assert.equal(dailyAction(lead({decision:"Approved",due:"2027-01-01"}),day),"");
});
test("sales metrics distinguish notes from genuine contacts and wins",()=>{
 const r=salesProgress([lead(),lead({stage:"Research",history:[{action:"Note"}]}),lead({stage:"Proposal",history:[{action:"Reply"},{action:"Proposal"}]}),lead({stage:"Won",history:[]})]);
 assert.equal(r.contacted.length,1);assert.equal(r.replied.length,2);assert.equal(r.proposals.length,1);assert.equal(r.won.length,1);
});

test("campaign goal counts only dated activity in the selected window",()=>{
 const data=[lead({stage:"Won",history:[{action:"Won",date:"2026-12-01"}]}),lead({stage:"Won",history:[{action:"Won",date:"2027-01-04"},{action:"Proposal",date:"2027-01-01"}]}),lead({stage:"Contacted",history:[{action:"First contact",date:"2026-12-25"},{action:"Follow-up",date:"2027-01-02"}]})];
 assert.deepEqual(campaignProgress(data,"2026-12-25","2027-01-24"),{contacted:1,replied:0,proposals:1,won:1});
});
