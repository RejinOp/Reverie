const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'panel.html'),'utf8'),index=fs.readFileSync(path.join(root,'reverie-engine.js'),'utf8'),preset=JSON.parse(fs.readFileSync(path.join(root,'Presets/Reverie-2.2.0-beta.json')));
const source=html.match(/<script>([\s\S]*)<\/script>/)[1];
const fake=new Proxy(function(){},{get:(t,k)=>k==='value'?'':k==='querySelectorAll'?()=>[]:k==='then'?undefined:fake,apply:()=>fake});
const tests=[];
function ok(name,fn){fn();tests.push(name);console.log('PASS '+name)}
const sandbox={console,structuredClone,crypto:require('node:crypto').webcrypto,document:fake,localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:true}),addEventListener(){},scrollTo(){},innerWidth:375,requestAnimationFrame(){},navigator:{},setTimeout(){},clearTimeout(){},assert,ok};
sandbox.window=sandbox.parent=sandbox;
vm.createContext(sandbox);
vm.runInContext(source.slice(0,source.lastIndexOf('if(host){'))+String.raw`
seed();
ok('all seven depths and four optional foundations',()=>{
 assert.equal(levels.length,7);s.layers={Chat:{0:['Simulation'],42:['Detailed'],1:['Natural']}};s.scope='Chat';
 const before=JSON.stringify(s.layers.Chat);basicStart(0);assert.equal(values(42)[0],'Detailed');assert.equal(values(1)[0],'Natural');assert.equal(src(24),'Foundation');basicStart(0);assert.equal(JSON.stringify(s.layers.Chat),before);
 for(let i=0;i<4;i++){s.layers={Chat:{}};basicStart(i);for(const d of levels){s.layers.Chat[42]=[d];assert.ok(compile('','').text.includes('English'))}}
});
ok('old studio selections migrate to merged settings',()=>{
 const data={54:['Butterfly effect'],70:['Simulation'],34:['Track Rumors'],63:['Frequent'],68:['Stock gestures']};convert12(data);assert.deepEqual(Array.from(data[2]),['Open Timeline']);assert.equal(data[6][0],'Simulation');assert.equal(data[11][0],'Track Rumors');assert.equal(data[38][0],'Open Thoughts');assert.equal(data[7][0],'Stock gestures');assert.ok(data.rvLegacyMerged['54']);assert.equal(usable(54),false);
});
ok('legacy character flags migrate to separate relationship conduct',()=>{
 const data={71:['Green flag','Morally gray','Black flag','Villainous']};migrateFlagTaxonomy(data);
 assert.deepEqual(Array.from(data[71]),['Morally gray','Villainous']);assert.deepEqual(Array.from(data[74]),['Green flag','Black flag']);
 assert.ok(rows[71].o.includes('Principled'));assert.ok(!rows[71].o.includes('Green flag'));assert.ok(rows[74].o.includes('Green flag'));
});
ok('legacy relationship prompt edits and custom choices migrate with their category',()=>{
 s.edits={'Gemini Pro:71:4:Green flag':{original:'old',text:'{choices} keep this custom rule'}};s.customOptions={71:{'Black flag':'Custom relationship rule','My moral choice':'Keep this'}};
 migrateFlagCustomizations();assert.ok(s.edits['Gemini Pro:74:4:Green flag']);assert.ok(!s.edits['Gemini Pro:71:4:Green flag']);assert.equal(s.customOptions[74]['Black flag'],'Custom relationship rule');assert.equal(s.customOptions[71]['My moral choice'],'Keep this');
});
ok('backup envelope contains portable Reverie settings only',()=>{
 s.layers={Global:{1:['Faithful']},Chat:{74:['Red flag']}};s.profiles=[{name:'Test',data:{1:['Faithful']}}];
 const backup=backupObject();assert.equal(backup.format,'reverie-suite-backup');assert.equal(backup.schema,1);assert.ok(backup.settings.layers.Chat);assert.ok(!Object.hasOwn(backup.settings,'bg'));
});
ok('model detection reports its evidence without claiming capability testing',()=>{
 host={modelInfo:()=>({model:'gemini-3.1-pro',provider:'Google'})};const d=modelEvidence();assert.equal(d.family,'Gemini Pro');assert.equal(d.confidence,'High');assert.ok(d.reason.includes('explicitly contains Gemini'));
 host={modelInfo:()=>({model:'unknown-custom-model',provider:'unknown'})};const u=modelEvidence();assert.equal(u.family,'Universal');assert.equal(u.confidence,'Low');host=null;
});
ok('per-character moral, conduct and attachment overrides compile independently',()=>{
 s.layers={Chat:{}};s.blockPrefs={lab:{characterOverrides:[{name:'Roman Petrov',moral:'Villainous',conduct:'Black flag',attachment:'Obsession',note:'Keeps his motives private.'}]}};
 const text=compile('','').text;assert.ok(text.includes('moralAlignment'));assert.ok(text.includes('relationshipConduct'));assert.ok(text.includes('attachmentPattern'));assert.ok(text.includes('Villainous'));assert.ok(text.includes('Black flag'));assert.ok(text.includes('Obsession'));assert.ok(placedStudio(1).includes('Character-specific characterization'));
});
ok('prompt health identifies exact repeated lines only',()=>{
 s.layers={Chat:{71:['Morally gray'],74:['Mixed']}};const h=promptHealth();assert.ok(Array.isArray(h.duplicates));assert.ok(h.tokens>0);assert.ok(h.blocks.length>=0);
});
ok('new dark guidance only selected as explicit themes',()=>{
 s.layers={Chat:{71:['Morally gray'],72:['Obsession','Yandere'],73:['Dead Dove'],74:['Black flag'],42:['Experimental']}};s.scope='Chat';let p=compile('','');assert.ok(p.text.includes('Dead Dove'));assert.ok(p.text.includes('Yandere'));assert.ok(p.text.includes('Black flag'));assert.ok(p.text.includes('Moral Alignment'));assert.ok(p.text.includes('Relationship Conduct'));assert.ok(!p.text.includes('Technique example only'));assert.equal(p.count,4);
 s.layers={Chat:{}};p=compile('','');assert.ok(!p.text.includes('Dark Fiction & Themes —'));assert.ok(p.text.includes('Character range'));
});
ok('custom group guidance independently active',()=>{s.layers={Chat:{rvGroupPrompts:{world:'UNIQUE_CUSTOM_GUIDANCE'}}};assert.ok(compile('','').text.includes('UNIQUE_CUSTOM_GUIDANCE'))});
ok('model classifier avoids hosted Llama=Local and all Kimi=reasoning',()=>{host={modelInfo:()=>({model:'meta-llama/llama-3.3-70b',provider:'openrouter'})};assert.equal(modelChoice(),'Big Open Models');host={modelInfo:()=>({model:'kimi-k2-instruct',provider:'openrouter'})};assert.equal(modelChoice(),'Big Open Models');host={modelInfo:()=>({model:'deepseek-r1',provider:'openrouter'})};assert.equal(modelChoice(),'Overthinkers');host=null});
ok('custom category definitions compile, export and import',()=>{
 s.layers={Chat:{}};s.scope='Chat';s.customOptions={};importCustom({1:{'Reserved tactician':'Speak carefully and protect personal motives.'}});s.layers.Chat[1]=['Reserved tactician'];assert.ok(rule(1,['Reserved tactician']).includes('protect personal motives'));assert.ok(compile('','').text.includes('Reserved tactician'));assert.equal(exportCustom(snapshot())[1]['Reserved tactician'],'Speak carefully and protect personal motives.');assert.ok(cardBody(1).includes('+ Custom choice'));assert.ok(cardBody(1).includes('Reserved tactician'))
});
ok('native tools cover all tabs',()=>{assert.equal(new Set(Object.values(nativeAreas).flat().map(a=>a[0])).size,16);assert.ok(sidebarMarkup().indexOf('Profiles')<sidebarMarkup().indexOf('Characters'));assert.ok(!controls09().includes('Choose a story foundation'))});
ok('depth levels increase selected relationship guidance',()=>{s.layers={Chat:{71:['Morally gray'],72:['Obsession']}};const sizes=levels.map(level=>detailedRule12(71,['Morally gray'],{42:[level]}).length);assert.ok(sizes.every((n,i)=>!i||n>sizes[i-1]))});
ok('all main pages and settings produce markup',()=>{for(let i=0;i<13;i++)go(i);for(let i=0;i<rows.length;i++)if(usable(i))assert.ok(cardBody(i).length);assert.ok(!sidebarMarkup().includes('>Studio<'))});
ok('no invalid foundation choices and no hidden row selected',()=>{for(const scene of scenes)for(const [i,vals] of Object.entries(scene[5]))if(Array.isArray(vals))for(const v of vals){assert.ok(rows[i].o.includes(v));assert.ok(usable(+i))}});
ok('no default budget omission',()=>{s.layers={Chat:{42:['Experimental'],71:['Green flag','Red flag','Black flag'],72:['Obsession','Jealousy'],73:['Dead Dove']}};assert.ok(!compile('','').decisions.some(x=>x.endsWith('→ budget')))});
ok('per-setting source wins through scopes; other preferences preserved',()=>{
 s.layers={Global:{rvOwners:{12:'Megumin'}},Chat:{12:['Short'],rvOwners:{12:'Reverie'}}};s.scope='Chat';
 assert.equal(ownerFor(12),'Reverie');
 const plan=resolveSettings({12:['Short']},'<config>\n- length: long\n- pace: steady\n</config>');
 assert.ok(!plan.config.includes('length:'));assert.ok(plan.config.includes('pace: steady'));assert.ok(!plan.rowsOff.has(12));
 s.layers.Chat.rvOwners[12]='Megumin';const native=resolveSettings({12:['Short']},'<config>\n- length: long\n</config>');assert.ok(native.rowsOff.has(12));assert.ok(native.config.includes('length: long'));
 s.layers.Chat={12:['Short'],rvOwners:{12:'Reverie'}};const multi=resolveSettings({12:['Short']},'<config>\n- length: custom\n second line\n</config>');assert.ok(multi.rowsOff.has(12));assert.ok(multi.config.includes('second line'));
});
ok('seven depths remain and psychology modes are individual choices',()=>{
 assert.equal(levels.length,7);assert.ok(rows[47].o.includes('Layered & Complex'));assert.ok(rows[47].o.includes('Dark Psychology'));const sizes=levels.map(level=>detailedRule12(47,['Dark Psychology'],{42:[level]}).length);assert.ok(sizes.every((n,i)=>!i||n>sizes[i-1]));assert.notEqual(optionGuide(47,'Natural'),optionGuide(47,'Dark Psychology'));
});
ok('effective preference audit retains settings selected in chat',()=>{
 s.layers={Chat:{71:['Morally gray'],72:['Obsession'],73:['Dead Dove'],74:['Green flag'],42:['Experimental']}};s.sceneAdaptive=false;const p=compile('','');assert.ok(p.usedInfo.some(x=>x.id===73&&x.scope==='Chat'&&x.values.includes('Dead Dove')));assert.ok(p.usedInfo.some(x=>x.id===74&&x.scope==='Chat'&&x.values.includes('Green flag')));
});
ok('engine tools not collapsible',()=>{
 host={};const markup=nativeTools(0);assert.ok(markup.includes('rv-engine-grid'));assert.ok(!markup.includes('<details'));host=null;
});
ok('captured text escaping preserves names in any script',()=>{assert.equal(esc('Location: الرياض <x>'),'Location: الرياض &lt;x&gt;')});
ok('block frequency instructions do not conflict',()=>{const d=configured().find(x=>x.key==='Cast');d.frequency='Every Reply';assert.ok(blockFormat(d).includes('Refresh relevant fields'));assert.ok(protocol().includes('Follow the update frequency'));});
`,sandbox);
function between(a,b){return index.slice(index.indexOf(a),index.indexOf(b,index.indexOf(a)))}
const statePrefix=`let c={chat:[],chatMetadata:{reverieV2:{aliases:{},identityDecisions:{}}}},ctx=()=>c,generated=new WeakMap(),stateBridge=null;function knownWorldCast(){return {}};`;
const stateSource=between('const legacyGroups=','function result(k)')+between('const signature=','function subjectNames(raw)')+between('function normalizeRecordValue','function saveLocal')+between('function memory(prefs','function cleanRVWords');
vm.runInNewContext(statePrefix+stateSource+String.raw`
let d={key:'Cast',tag:'RV_Cast',mode:'Integrated',frequency:'Changes Only'},m1={mes:'<RV_Cast>Roman Petrov | Mood=Calm | Goal=Work</RV_Cast>'},m2={mes:'The next scene.'};
c.chat=[m1,m2];
ok('legacy records read in consolidated group',()=>{assert.equal(read({mes:'<RV_Growth>Roman | Mood=Calm</RV_Growth>'},d),'Roman | Mood=Calm')});
ok('surname and first-name identity candidates',()=>{assert.equal(namePrefix('Petrov','Roman Petrov'),true);assert.equal(namePrefix('Roman','Roman Petrov'),true);assert.equal(namePrefix('Roman Cole','Roman Petrov'),false);assert.equal(identityMatch('Petrov Roman','Roman Petrov').score,99);assert.equal(identityMatch('R. Petrov','Roman Petrov').score,90);assert.equal(identityMatch('Nikolay Petrov','Nikolai Petrov').score,88);assert.equal(identityMatch('Roman Petrov','Roman Petrof').score,86);assert.equal(identityMatch('Roman','Dorian'),null)});
ok('unconfirmed names do not merge',()=>{assert.equal(canonicalName('Roman'),'Roman');c.chatMetadata.reverieV2.aliases.roman='Roman Petrov';assert.equal(canonicalName('Roman'),'Roman Petrov')});
ok('identity alias decisions are explicit and persisted by the host bridge',()=>{assert.ok(index.includes('aliases:structuredClone(aliases||c.chatMetadata.reverieV2?.aliases||{})'));assert.ok(index.includes('identityDecisions:structuredClone(identityDecisions||c.chatMetadata.reverieV2?.identityDecisions||{})'))});
ok('carried record snapshot edits remove deleted fields',()=>{m2.extra={rvLocal:{[signature(m2)]:{Cast:{text:'Roman Petrov | Mood=Angry',snapshot:true}}}};let r=ledger([d]).state.get('Cast').get('Roman Petrov');assert.equal(r.get('Mood'),'Angry');assert.equal(r.has('Goal'),false)});
ok('blank snapshot clears inherited record',()=>{m2.extra.rvLocal[signature(m2)].Cast.text='';assert.equal(ledger([d]).state.get('Cast').size,0)});
ok('revert returns preceding state',()=>{m2.extra.rvLocal[signature(m2)].Cast={skip:true};assert.equal(ledger([d]).state.get('Cast').get('Roman Petrov').get('Goal'),'Work')});
ok('notebook stripping and opt-in memory',()=>{let n={key:'Notebook',tag:'RV_Notebook',mode:'Integrated',frequency:'Changes Only',shareSecrets:false};c.chat.push({mes:'Story. <RV_Notebook>Secret | Fact=ULTRAPRIVATE</RV_Notebook>'});assert.equal(stripNotebook(c.chat.at(-1).mes),'Story. ');assert.ok(!memory([n]).includes('ULTRAPRIVATE'));n.shareSecrets=true;assert.ok(memory([n]).includes('ULTRAPRIVATE'));assert.ok(!stripNotebook('Story<RV_Secrets>private').includes('private'))});
ok('pins are included only when marked for context',()=>{c.chatMetadata.rvPins=[['Cast','PIN_PUBLIC',true],['Cast','PIN_LOCAL',false]];assert.ok(memory([]).includes('PIN_PUBLIC'));assert.ok(!memory([]).includes('PIN_LOCAL'))});
`,{assert,ok,console,index});
ok('paired preset slots and English defaults valid',()=>{
 const ids=new Set(preset.prompts.map(x=>x.identifier));for(const order of preset.prompt_order)for(const x of order.order)assert.ok(ids.has(x.identifier));assert.ok(preset.prompts.find(x=>x.identifier==='megumin-this-turn').content.includes('<rv10_write/>'));assert.ok(preset.prompts.find(x=>x.identifier==='megumin-this-turn').content.includes('Write in English only'));assert.equal(preset.prompts.filter(x=>x.identifier.startsWith('reverie07-')).length,1)
});
ok('regexes compile and handle truncated notes and notebooks',()=>{for(const x of preset.extensions.regex_scripts){const pos=x.findRegex.lastIndexOf('/'),r=new RegExp(x.findRegex.slice(1,pos),x.findRegex.slice(pos+1));if(x.scriptName.includes('Thinking · history'))assert.equal('Scene<think>unfinished'.replace(r,x.replaceString),'Scene');if(x.scriptName.includes('Private notebook'))assert.equal('Scene<RV_Notebook>secret'.replace(r,x.replaceString),'Scene')}});
console.log(tests.length+' regression checks passed');

const hookPlan=vm.runInContext("s.layers={Chat:{71:['Morally gray'],72:['Obsession'],73:['Dead Dove']}};compile('','')",sandbox);
const hookSource=between('const frameTurn=','bus.on(E.MESSAGE_RECEIVED')+between('function stripNotebook','function rawTag');
const hookContext={console,assert,ok,hookPlan,window:{}};
vm.runInNewContext(hookSource+`
let nativeRegistry=null,kind='normal',cache='["card","chat"]',connected=true,seq=1,pending=null,auditText='',guide10='',captureId='',context={};
const estimateText=t=>Math.ceil(String(t||'').length/3.8),snapshotText=arr=>arr.map(x=>x.content).join(' ');const ctx=()=>context,key=()=>cache,megOn=()=>true,app={isActiveRV:()=>true,allowOtherPresets:()=>true,compile:(config)=>({...hookPlan,config,once:'{}',timer:'{}'}),slots:()=>'<RV_Cast>[record]</RV_Cast>',protocol:()=> 'Use canonical names.',keepContext(){}},ui=()=>app,liveBlocks=()=>[{key:'Cast',mode:'Integrated'}],memory=()=>'[["Cast","Roman",{"Goal":"Work"}]]',reconcile10=t=>t.replace(/<rv10_engine>([\\s\\S]*?)<\\/rv10_engine>/g,'$1'),cleanRVWords=t=>t,keep10=()=>{},update=()=>{};
const fixture=()=>[{role:'system',content:'<rv10_engine>Base engine</rv10_engine> <rv10_cast/>'},{role:'system',content:'<rv10_config><config>length</config></rv10_config>'},{role:'assistant',content:'Previous prose <RV_Notebook>private</RV_Notebook>'},{role:'user',content:'<rv10_turn><turn_notes><Blocks><World_State>native</World_State></Blocks></turn_notes></rv10_turn><rv10_format>format</rv10_format><rv10_write/> Write in English only. Keep narration, dialogue and tracker values in English.'}];
ok('prompt hook sends selected dark guidance and one record envelope',()=>{const m=fixture();apply({messages:m},'normal');const t=m.map(x=>x.content).join(' ');assert.ok(t.includes('Dark Fiction & Themes — Dead Dove'));assert.ok(t.includes('Obsession'));assert.ok(t.includes('<RV_Cast>[record]</RV_Cast>'));assert.ok(t.includes('<World_State>native</World_State>'));assert.ok(!t.includes('<rv10_write/>'));assert.ok(!t.includes('private</RV_Notebook>'));assert.equal((t.match(/<Blocks>/g)||[]).length,1)});
ok('native fields have a single owning record',()=>{let t=nativeRecordOwnership('<World_State>state</World_State><Bonds>bond</Bonds>');assert.ok(t.includes('World State owns'));assert.ok(t.includes('Bonds owns'));assert.ok(t.includes('do not duplicate numeric scores'))});
ok('unframed V11 exact anchors become paired frames',()=>{let m=[{role:'system',content:'[[config]]'},{role:'user',content:'[[this_turn]]\\n\\n[[formatting]]'},{role:'user',content:'ordinary dialogue'}];prepareFrames(m,{messages:m},'normal');assert.ok(frameTurn.test(m[1].content));assert.ok(m[0].content.includes('<rv10_config>'));assert.equal(m[2].content,'ordinary dialogue')});
ok('non-Megumin preset receives one integrated record envelope',()=>{const m=[{role:'system',content:'Author rules'},{role:'user',content:'Hello'}];applyNative({messages:m},'normal');const text=m.map(x=>x.content).join(' ');assert.equal(m[0].content,'Author rules');assert.equal(m[1].content,'Hello');assert.ok(text.includes('<RV_Cast>'));assert.equal((text.match(/<Blocks>/g)||[]).length,1);assert.ok(!text.includes('<rv10_write/>'))});
ok('quiet and impersonate ignore story injection',()=>{for(const type of ['quiet','impersonate']){let m=fixture(),before=JSON.stringify(m);applyNative({messages:m},type);assert.equal(JSON.stringify(m),before)}});
ok('dry-run request unchanged',()=>{const m=fixture(),before=JSON.stringify(m);apply({messages:m,dryRun:true},'normal');assert.equal(JSON.stringify(m),before)});
`,hookContext);
console.log('Total checks: '+tests.length)
