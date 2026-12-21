const START=1000, RISK_RATE=.01, DAILY_LIMIT=.03;
let state=JSON.parse(localStorage.getItem("paperBotV1")||"null")||{balance:START,pnl:0,open:[],history:[],dayLoss:0};
const $=id=>document.getElementById(id), money=n=>"₹"+Number(n).toFixed(2);
function save(){localStorage.setItem("paperBotV1",JSON.stringify(state));render()}
function render(){
 $("capital").textContent=money(START);$("balance").textContent=money(state.balance);$("pnl").textContent=(state.pnl>=0?"+":"")+money(state.pnl);$("pnl").style.color=state.pnl>=0?"#71e0b5":"#ff8d9a";$("openCount").textContent=state.open.length;$("tradeCount").textContent=state.history.length+" records";
 $("openRows").innerHTML=state.open.length?state.open.map(t=>`<tr><td>${t.pair}</td><td>${t.side}</td><td>${money(t.price)}</td><td>${money(t.amount)}</td><td>${money(t.risk)}</td><td><button class="close" onclick="closeTrade('${t.id}')">Close demo</button></td></tr>`).join(""):'<tr><td colspan="6" class="empty">अभी कोई open trade नहीं है।</td></tr>';
 $("historyRows").innerHTML=state.history.length?[...state.history].reverse().map(t=>`<tr><td>${t.time}</td><td>${t.pair}</td><td>${t.side}</td><td>${money(t.price)}</td><td>${money(t.amount)}</td><td style="color:${t.result>=0?'#71e0b5':'#ff8d9a'}">${t.result>=0?'+':''}${money(t.result)}</td></tr>`).join(""):'<tr><td colspan="6" class="empty">अभी history खाली है।</td></tr>';
}
$("tradeForm").addEventListener("submit",e=>{e.preventDefault();let price=+$("price").value,amount=+$("amount").value,sl=+$("sl").value,risk=amount*sl/100;
 if(!(price>0&&amount>=10)){alert("Price और amount सही भरें।");return}if(risk>START*RISK_RATE){alert("Risk limit पार है। Amount या Stop Loss कम करें। अधिकतम risk ₹10 है।");return}if(amount>state.balance){alert("Available balance कम है।");return}
 state.balance-=amount;state.open.push({id:Date.now().toString(),pair:$("pair").value,side:$("side").value,price,amount,risk});save();e.target.reset();$("price").value=100;$("amount").value=100;$("sl").value=2;
});
window.closeTrade=id=>{let i=state.open.findIndex(x=>x.id===id);if(i<0)return;let t=state.open.splice(i,1)[0];let result=0;state.balance+=t.amount;state.history.push({...t,result,time:new Date().toLocaleString("en-IN")});save();alert("Demo position closed. P&L ₹0.00 (price movement is not simulated).")};
$("sampleSignal").onclick=()=>{let s=["WAIT","BUY (DEMO)","WAIT","SELL (DEMO)"][Math.floor(Math.random()*4)];$("signal").textContent=s;$("signalText").textContent="Random sample only — real market analysis नहीं। इसे trade recommendation न मानें।"};
$("reset").onclick=()=>{if(confirm("सभी demo trades और history मिटाकर ₹1,000 से reset करें?")){state={balance:START,pnl:0,open:[],history:[],dayLoss:0};save()}};
render();