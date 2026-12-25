
"use strict";
/* Pure text functions (also tested in Node) */
function countWords(t){t=(t||"").trim();return t?t.split(/\s+/).length:0}
function countSentences(t){var m=(t||"").match(/[^.!?]+[.!?]+/g);return m?m.length:((t||"").trim()?1:0)}
function countParagraphs(t){return (t||"").split(/\n\s*\n/).filter(function(p){return p.trim()}).length}
function textStats(t){t=t||"";var words=countWords(t);return{words:words,chars:Array.from(t).length,charsNoSpaces:Array.from(t.replace(/\s/g,"")).length,
 letters:(t.match(/\p{L}/gu)||[]).length,digits:(t.match(/\p{N}/gu)||[]).length,lines:t?t.split("\n").length:0,
 sentences:countSentences(t),paragraphs:countParagraphs(t),bytes:new Blob([t]).size,
 readingMin:words/225,speakingMin:words/140,
 longest:(t.match(/\S+/g)||[]).reduce(function(a,w){return w.length>a.length?w:a},"")}}
function toTitleCase(t){var small={a:1,an:1,the:1,and:1,but:1,or:1,nor:1,for:1,so:1,yet:1,at:1,by:1,in:1,into:1,of:1,on:1,to:1,with:1,from:1,as:1,per:1,via:1};
 return (t||"").toLowerCase().replace(/\S+/g,function(w,i){var core=w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi,"");
  if(i>0&&small[core])return w;return w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
function toSentenceCase(t){var s=(t||"").toLowerCase().replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g,function(m){return m.toUpperCase()});
 return s.replace(/\bi\b/g,"I").replace(/\bi'/g,"I'")}
function dedupeLines(t,ignoreCase,trim){var seen={},out=[];(t||"").split("\n").forEach(function(l){
 var k=trim?l.trim():l;if(ignoreCase)k=k.toLowerCase();if(!(k in seen)){seen[k]=1;out.push(trim?l.trim():l)}});return out.join("\n")}
function removeExtraSpaces(t,emptyLines){var s=(t||"").split("\n").map(function(l){return l.replace(/[ \t]+/g," ").trim()}).join("\n");
 s=s.replace(/\n{3,}/g,"\n\n");if(emptyLines)s=s.split("\n").filter(function(l){return l.trim()}).join("\n");return s}
function sortLines(t,order,natural,dedupe){var lines=(t||"").split("\n").filter(function(l){return l.trim()!==""});
 if(dedupe)lines=dedupeLines(lines.join("\n"),true,true).split("\n").filter(Boolean);
 lines.sort(function(a,b){return natural?a.localeCompare(b,undefined,{numeric:true,sensitivity:"base"}):a.toLowerCase().localeCompare(b.toLowerCase())});
 if(order==="za")lines.reverse();return lines.join("\n")}
function removeLineBreaks(t,join,keepPara){if(keepPara)return (t||"").split(/\n\s*\n/).map(function(p){return p.split("\n").map(function(l){return l.trim()}).filter(Boolean).join(join)}).join("\n\n");
 return (t||"").split("\n").map(function(l){return l.trim()}).filter(Boolean).join(join)}
function reverseText(t,mode){t=t||"";if(mode==="words")return t.split(/(\s+)/).reverse().join("");
 if(mode==="lines")return t.split("\n").reverse().join("\n");return Array.from(t).reverse().join("")}
function repeatText(t,count,sep){count=Math.max(1,Math.min(10000,count|0));return Array(count).fill(t||"").join(sep)}
function slugify(t){return (t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
 .replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var MORSE={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-","_":"..--.-",'"':".-..-.","$":"...-..-","@":".--.-."};
function morseEncode(t){return (t||"").toUpperCase().split(/\s+/).filter(Boolean).map(function(w){
 return Array.from(w).map(function(c){return MORSE[c]||""}).filter(Boolean).join(" ")}).join(" / ")}
function morseDecode(t){var rev={};Object.keys(MORSE).forEach(function(k){rev[MORSE[k]]=k});
 return (t||"").trim().split(/\s*\/\s*/).map(function(w){return w.split(/\s+/).filter(Boolean).map(function(c){return rev[c]||"�"}).join("")}).join(" ")}
function findReplace(t,find,repl,o){o=o||{};if(!find)return{text:t,count:0};
 var pat=o.regex?find:find.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 if(o.wholeWord&&!o.regex)pat="\\b"+pat+"\\b";
 var re;try{re=new RegExp(pat,"g"+(o.caseSensitive?"":"i"))}catch(e){return{text:t,count:-1,error:e.message}}
 var count=(t.match(re)||[]).length;return{text:t.replace(re,repl),count:count}}
function addLineNumbers(t,start,style,skipEmpty){var n=start;return (t||"").split("\n").map(function(l){
 if(skipEmpty&&!l.trim())return l;var sep=style==="-"?" - ":style+" ";return (n++)+sep+l}).join("\n")}
function diffWords(a,b){var A=(a||"").split(/\s+/).filter(Boolean),B=(b||"").split(/\s+/).filter(Boolean);
 var m=A.length,n=B.length,dp=[];for(var i=0;i<=m;i++){dp.push(new Array(n+1).fill(0))}
 for(i=m-1;i>=0;i--)for(var j=n-1;j>=0;j--)dp[i][j]=A[i]===B[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 var out=[],x=0,y=0,same=0;
 while(x<m&&y<n){if(A[x]===B[y]){out.push({t:"same",w:A[x]});same++;x++;y++}
  else if(dp[x+1][y]>=dp[x][y+1]){out.push({t:"del",w:A[x]});x++}else{out.push({t:"ins",w:B[y]});y++}}
 while(x<m)out.push({t:"del",w:A[x++]});while(y<n)out.push({t:"ins",w:B[y++]});
 var sim=(m+n)?Math.round(200*same/(m+n)):100;return{parts:out,similarity:sim,added:out.filter(function(p){return p.t==="ins"}).length,removed:out.filter(function(p){return p.t==="del"}).length}}
if(typeof module!=="undefined"&&module.exports){module.exports={countWords:countWords,textStats:textStats,toTitleCase:toTitleCase,toSentenceCase:toSentenceCase,dedupeLines:dedupeLines,removeExtraSpaces:removeExtraSpaces,sortLines:sortLines,removeLineBreaks:removeLineBreaks,reverseText:reverseText,repeatText:repeatText,slugify:slugify,morseEncode:morseEncode,morseDecode:morseDecode,findReplace:findReplace,addLineNumbers:addLineNumbers,diffWords:diffWords}}

/* UI */
if(typeof document!=="undefined"){
var $=function(id){return document.getElementById(id)};
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function fmtTime(min){if(min<1)return Math.round(min*60)+" sec";var h=Math.floor(min/60),m=Math.round(min%60);return h?h+" hr "+m+" min":m+" min"}
document.addEventListener("DOMContentLoaded",function(){
 /* theme */
 var saved=localStorage.getItem("tt-theme");if(saved)document.documentElement.dataset.theme=saved;
 var tb=$("themeBtn");if(tb)tb.onclick=function(){var d=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=d;localStorage.setItem("tt-theme",d)};
 var mb=$("menuBtn");if(mb)mb.onclick=function(){var n=$("mainNav");n.style.display=n.style.display==="flex"?"":"flex"};
 /* homepage search + recently used */
 var search=$("toolSearch");
 if(search){search.addEventListener("input",function(){var q=search.value.toLowerCase();
  document.querySelectorAll("[data-name]").forEach(function(c){c.style.display=c.dataset.name.toLowerCase().indexOf(q)>-1?"":"none"})});
  var recent=[];try{recent=JSON.parse(localStorage.getItem("tt-recent")||"[]")}catch(e){}
  var box=$("recentBox");
  if(box&&recent.length){box.innerHTML="<h2 class='sec'>Recently Used</h2><div class='grid'>"+recent.map(function(r){
   return "<a class='card' data-name='"+esc(r.name)+"' href='"+r.url+"'><div class='tile' style='background:"+r.color+"'>"+r.icon+"</div><b>"+esc(r.name)+"</b><span>Open again</span></a>"}).join("")+"</div>"}}
 /* tool page */
 var tool=document.body.dataset.tool;if(!tool)return;
 try{var rec=JSON.parse(localStorage.getItem("tt-recent")||"[]");
  rec=rec.filter(function(r){return r.url!==location.pathname});
  rec.unshift({name:document.body.dataset.toolname,url:location.pathname,icon:document.body.dataset.icon,color:document.body.dataset.color});
  localStorage.setItem("tt-recent",JSON.stringify(rec.slice(0,4)))}catch(e){}
 var input=$("input"),input2=$("input2"),output=$("output"),stats=$("stats"),msg=$("msg");
 var undoStack=[],redoStack=[];
 function say(t,err){msg.textContent=t;msg.className="msg"+(err?" err":"")}
 function val(id){var e=$(id);return e?e.value:""}function chk(id){var e=$(id);return e?e.checked:false}
 function compute(){
  var t=input.value,out="",extra="";
  try{
  switch(tool){
   case "word-counter":case "character-counter":case "paragraph-counter":case "reading-time-calculator":out=t;break;
   case "uppercase-converter":out=t.toUpperCase();break;
   case "lowercase-converter":out=t.toLowerCase();break;
   case "title-case-converter":out=toTitleCase(t);break;
   case "sentence-case-converter":out=toSentenceCase(t);break;
   case "remove-duplicate-lines":out=dedupeLines(t,chk("opt-ignorecase"),chk("opt-trim"));
    extra="Removed "+(t.split("\n").length-out.split("\n").length)+" duplicate line(s).";break;
   case "remove-extra-spaces":out=removeExtraSpaces(t,chk("opt-emptylines"));break;
   case "sort-lines":out=sortLines(t,val("opt-order"),chk("opt-natural"),chk("opt-dedupe"));break;
   case "line-break-remover":out=removeLineBreaks(t,val("opt-join"),chk("opt-keeppara"));break;
   case "reverse-text":out=reverseText(t,val("opt-mode"));break;
   case "text-repeater":out=repeatText(t,parseInt(val("opt-count"))||1,val("opt-sep")==="\\n"?"\n":val("opt-sep"));break;
   case "text-to-url-slug":out=slugify(t);break;
   case "invisible-character-generator":out="\u3164".repeat(Math.max(1,Math.min(100,parseInt(val("opt-count"))||1)));
    extra="Generated "+out.length+" invisible character(s). Click Copy Output.";break;
   case "morse-code-translator":out=val("opt-mode")==="decode"?morseDecode(t):morseEncode(t);break;
   case "find-and-replace":var r=findReplace(t,val("opt-find"),val("opt-replace"),
     {caseSensitive:chk("opt-case"),wholeWord:chk("opt-word"),regex:chk("opt-regex")});
    out=r.text;extra=r.count<0?"Invalid pattern: "+r.error:"Replaced "+r.count+" match(es).";break;
   case "line-number-generator":out=addLineNumbers(t,parseInt(val("opt-start"))||1,val("opt-style"),chk("opt-skipempty"));break;
   case "text-compare":var d=diffWords(t,input2?input2.value:"");
    $("diffBox").innerHTML=d.parts.map(function(p){return p.t==="same"?esc(p.w):"<"+p.t+">"+esc(p.w)+"</"+p.t+">"}).join(" ")||"<em>Nothing to compare yet.</em>";
    out=d.parts.filter(function(p){return p.t!=="del"}).map(function(p){return p.w}).join(" ");
    extra="Similarity "+d.similarity+"% · "+d.added+" word(s) added · "+d.removed+" removed.";break;
   default:out=t;
  }}catch(e){say("Error: "+e.message,true)}
  if(output)output.value=out;
  var s=textStats(t),so=textStats(out);
  var wpm=parseInt(val("opt-wpm"))||225;
  stats.innerHTML="<span class='stat'><b>"+s.words+"</b> words</span><span class='stat'><b>"+s.chars+"</b> characters</span>"+
   "<span class='stat'><b>"+s.charsNoSpaces+"</b> without spaces</span><span class='stat'><b>"+s.sentences+"</b> sentences</span>"+
   "<span class='stat'><b>"+s.paragraphs+"</b> paragraphs</span><span class='stat'><b>"+s.lines+"</b> lines</span>"+
   "<span class='stat'>Reading <b>"+fmtTime(s.words/wpm)+"</b></span><span class='stat'>Speaking <b>"+fmtTime(s.speakingMin)+"</b></span>"+
   (tool==="word-counter"&&s.longest?"<span class='stat'>Longest word <b>"+esc(s.longest)+"</b></span>":"")+
   (out!==t?"<span class='stat'>Output <b>"+so.chars+"</b> characters</span>":"");
  if(extra)say(extra);else if(msg.textContent&&!msg.classList.contains("err"))say("");
 }
 var lastPush=0;
 function pushUndo(){var now=Date.now();if(now-lastPush>800){undoStack.push(input.value);if(undoStack.length>50)undoStack.shift();redoStack=[];lastPush=now}}
 input.addEventListener("input",function(){pushUndo();compute()});
 if(input2)input2.addEventListener("input",compute);
 document.querySelectorAll(".controls input,.controls select").forEach(function(e){e.addEventListener("input",compute);e.addEventListener("change",compute)});
 $("btnCopy").onclick=function(){var txt=output?output.value:"";
  if(!txt){say("Nothing to copy yet — enter some text first.",true);return}
  function done(){say("Copied to clipboard ✓")}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fallback()})}else fallback();
  function fallback(){if(output){output.select();try{document.execCommand("copy");done()}catch(e){say("Copy blocked by browser. Select the output text and press Ctrl+C (or long-press → Copy on mobile).",true)}}}};
 $("btnPaste").onclick=function(){
  if(navigator.clipboard&&navigator.clipboard.readText){navigator.clipboard.readText().then(function(txt){
   pushUndo();input.value=txt;compute();say("Pasted from clipboard ✓")},function(){
   say("Paste blocked by browser. Click the input box and press Ctrl+V (or long-press → Paste on mobile).",true);input.focus()})}
  else{say("Click the input box and press Ctrl+V (or long-press → Paste on mobile).",true);input.focus()}};
 $("btnClear").onclick=function(){pushUndo();input.value="";if(input2)input2.value="";compute();say("Cleared.");input.focus()};
 $("btnDownload").onclick=function(){var txt=output?output.value:"";
  if(!txt){say("Nothing to download yet.",true);return}
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain;charset=utf-8"}));
  a.download=tool+".txt";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);say("Downloaded "+tool+".txt ✓")};
 $("btnSample").onclick=function(){pushUndo();input.value=document.body.dataset.sample||"";compute();say("Sample text loaded.")};
 $("btnUndo").onclick=function(){if(!undoStack.length){say("Nothing to undo.",true);return}
  redoStack.push(input.value);input.value=undoStack.pop();compute();say("Undone.")};
 $("btnRedo").onclick=function(){if(!redoStack.length){say("Nothing to redo.",true);return}
  undoStack.push(input.value);input.value=redoStack.pop();compute();say("Redone.")};
 compute();
});
}
