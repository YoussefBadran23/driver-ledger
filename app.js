/* Driver Day Ledger — app logic.
   Storage: Supabase when config.js is filled in (with an offline outbox), otherwise this phone only. */
(function () {
"use strict";

/* ================= text ================= */
const T = {
ar:{dir:"rtl",app:"دفتر السواق",cur:"ج",tabToday:"النهارده",tabCheck:"الرحلة تستاهل؟",tabReport:"التقرير",tabSettings:"الإعدادات",
goalToday:"هدف النهارده",debt:"القسط اليومي",college:"الكلية",stillNeed:"فاضل لك",covered:"غطيت هدف النهارده",freeSpend:"زيادة تقدر تصرفها",
statusGood:"اليوم مغطي",statusDebtOnly:"القسط مغطي، التحويش لسه",statusShort:"لسه ما غطيتش القسط",statusLoss:"يوم خسران: المصاريف أكتر من الدخل",
netToday:"صافي ربح النهارده",cashHand:"الكاش اللي في جيبك",uberBal:"رصيدك مع أوبر",uberOwes:"أوبر عليها لك",youOwe:"عليك لأوبر",even:"متساوي",
fares:"إجمالي الأجرة",fee:"عمولة أوبر",tips:"بقشيش",uberAdj:"حوافز وخصومات أوبر",expenses:"المصاريف",net:"الصافي",trips:"رحلات",
addCash:"+ رحلة كاش",addCard:"+ رحلة فيزا",addExp:"+ مصروف",payDebt:"دفعت البيت / الجمعية",saveCollege:"حوّش فلوس",settle:"تسوية مع أوبر",
log:"سجل النهارده",emptyLog:"لسه مفيش حاجة متسجلة النهارده. كل رحلة خلصت سجلها في ثانيتين بالزرار اللي فوق.",
seeExample:"شوف مثال ليوم كامل",exampleOn:"ده مثال بس، مش متسجل.",exitExample:"اقفل المثال",
fare:"الأجرة اللي دفعها الزبون",count:"عدد الرحلات (لو بتسجل مجموع)",km:"المسافة كم",mins:"الوقت بالدقايق",tip:"بقشيش",amount:"المبلغ",
save:"سجل",cancel:"إلغاء",del:"امسح",cat:"نوع المصروف",
c_fuel:"بنزين / غاز",c_food:"أكل وشرب",c_smoke:"سجاير",c_wash:"غسيل",c_maint:"صيانة",c_phone:"رصيد ونت",c_park:"ركنة وكارتة",c_fine:"مخالفة",c_other:"حاجة تانية",
cashTrip:"رحلة كاش",cardTrip:"رحلة فيزا",expense:"مصروف",debtPay:"قسط",collegeSave:"تحويش كلية",payout:"أوبر حولت لك",payUber:"دفعت لأوبر",
settleWhich:"إيه اللي حصل؟",
checkTitle:"الرحلة دي تستاهل؟",checkHint:"لما يكون عندك وقت، أو بعد الرحلة: اكتب تفاصيلها عشان تعرف كانت تستاهل ولا لأ.",offer:"الأجرة المعروضة",pickupKm:"مسافة الوصول للزبون كم",tripKm:"مسافة الرحلة كم",tripMin:"وقت الرحلة كله بالدقايق",payType:"طريقة الدفع",cash:"كاش",card:"فيزا",
youKeep:"اللي هيفضل لك",perHour:"في الساعة",perKm:"في الكيلو",carCost:"بنزين واستهلاك العربية",needHour:"محتاج في الساعة عشان تغطي هدفك",
vGood:"رحلة كويسة، اقبل",vOk:"مقبولة لو مفيش أحسن",vBad:"خسرانة، سيبها لو تقدر",cashNote:"لو كاش: هتاخد الأجرة كلها في إيدك، بس العمولة هتتسجل عليك لأوبر",
reportTitle:"التقرير",last7:"آخر ٧ أيام",last30:"آخر ٣٠ يوم",daysWorked:"أيام شغل",avgNet:"متوسط الصافي في اليوم",daysCovered:"أيام غطت القسط",
whereMoney:"فلوسك بتروح فين",bestHours:"أحسن ساعات الشغل",bestHoursNote:"متوسط اللي بتكسبه في كل ساعة من اليوم. الأعمدة الغامقة أحسن ٣ ساعات.",
cashVsCard:"كاش ولا فيزا",collegeProg:"الكلية",saved:"متحوش",daysLeft:"يوم فاضل",perDayNeed:"محتاج تحوش في اليوم",advice:"نصايح من أرقامك",noData:"مفيش بيانات كفاية لسه. سجل كام يوم وارجع هنا.",
setTitle:"الإعدادات",setDebt:"القسط اليومي",setCollegeTotal:"مصاريف الكلية",setDeadline:"آخر ميعاد للدفع",setCollegeStart:"متحوش للكلية قبل ما تبدأ",
iosUber:"على الآيفون: بعد ما توافق في صفحة أوبر، لو فتحت في سفاري ارجع للتطبيق من الشاشة الرئيسية، هتلاقيه متوصل.",
debt_home:"البيت",debt_gameya:"الجمعية",paidFor:"دفعت:",whichDebt:"دفعت لإيه؟",setHome:"للبيت كل يوم",setGameya:"للجمعية كل يوم",
hello:"أهلاً يا {n}",notOwner:"التطبيق ده لصاحبه بس. ادخل بالحساب الصح.",
setMinPerKm:"دقايق لكل كيلو في الزحمة (لو لسه مفيش رحلات كفاية)",
ruleTitle:"قاعدة القبول السريعة",ruleLabel:"اضرب الكيلومترات كلها في",ruleHow:"لما الرحلة تظهر: اجمع مسافة الوصول للزبون + مسافة الرحلة، واضربهم في {g}. لو الأجرة أكتر، اقبل.",
ruleKm:"الكيلومترات كلها",ruleGood:"اقبل لو الأجرة",ruleOk:"مقبولة من",
ruleLearned:"محسوبة من رحلاتك: بتاخد {m} دقيقة في الكيلو في المتوسط (من {n} رحلة).",ruleDefault:"محسوبة على {m} دقيقة لكل كيلو. سجّل المسافة والوقت في رحلاتك، وبعد ١٠ رحلات الرقم هيتظبط على شغلك إنت.",
ruleTip:"صوّر الجدول ده وحطه خلفية للموبايل أو الزقه جنب الطارة. الرقم بيتغير لو هدفك اتغير.",
setCommission:"عمولة أوبر %",setCostKm:"تكلفة الكيلو (بنزين + استهلاك)",setHours:"ساعات الشغل في اليوم",setStartBal:"رصيد أوبر وقت البداية (سالب لو عليك)",setDayStart:"اليوم بيبدأ الساعة",
saveSettings:"احفظ الإعدادات",savedOk:"اتحفظ",
syncCloud:"بيتحفظ على حسابك ويبان على أي موبايل.",syncLocal:"بيتحفظ على الموبايل ده بس. (قاعدة البيانات مش متوصلة)",pendingN:"{n} حاجة مستنية النت عشان تترفع.",
howData:"لو أوبر وافقت على التطبيق، دوس «وصّل أوبر» وهيسحب رحلاتك لوحده. لحد كده: نزّل ملف بياناتك من أوبر وارفعه من «استورد ملف أوبر»، أو سجل كل رحلة بإيدك.",
lang:"English",feeNote:"العمولة في الرحلات اللي بتسجلها بإيدك بتتحسب تقريبي من النسبة في الإعدادات. رحلات أوبر المسحوبة بتيجي بالعمولة الحقيقية.",
dayLossTip:"فيه {n} يوم المصاريف فيهم كانت أكبر من الدخل.",bigCatTip:"«{c}» واكلة {p}% من الأجرة. دي أكبر حاجة بتسحب فلوسك.",
smokeTip:"السجاير لوحدها كلفتك {a} ج في الفترة دي، يعني حوالي {d} ج في اليوم.",
cashOweTip:"عليك لأوبر {a} ج من رحلات الكاش. خليهم على جنب في جيب لوحده عشان ما يتصرفوش.",
hourTip:"أحسن وقت ليك {h}. حاول تكون شغال الساعات دي.",collegeTip:"عشان تلحق الكلية محتاج {a} ج في اليوم. لو حوشتهم أول ما تكسبهم مش هتلاقي نفسك متأخر.",
shortTip:"متوسطك {a} ج في اليوم، أقل من القسط ({d} ج). محتاج ساعات زيادة أو رحلات أحسن.",
okTip:"متوسطك بيغطي القسط وكل التحويش. حافظ على كده.",
from:"من",perDayShort:"/يوم",hourFmt:"الساعة {h}",today:"النهارده",
loginTitle:"ادخل حسابك",email:"الإيميل",password:"الباسورد (٦ حروف على الأقل)",signIn:"دخول",signUp:"اعمل حساب جديد",signOut:"خروج",
loginHint:"حساب واحد ليك، وتقدر تفتحه من أي موبايل أو كمبيوتر.",checkEmail:"اتبعت لك إيميل تأكيد. افتحه ودوس على اللينك، وبعدين ادخل هنا.",
account:"الحساب",uberTitle:"أوبر",uberNot:"مش متوصل بأوبر.",uberOk:"متوصل بأوبر. آخر سحب: {t}",uberNever:"لسه ما اتسحبش",uberErr:"آخر محاولة فشلت: {e}",
connectUber:"وصّل أوبر",syncUber:"اسحب رحلاتي دلوقتي",syncing:"بيسحب…",synced:"اتسحب {n} حاجة جديدة",uberNeedCloud:"ربط أوبر محتاج قاعدة البيانات تكون متوصلة.",
importCsv:"استورد ملف أوبر (CSV)",exportJson:"نزّل نسخة احتياطية",importTitle:"استيراد ملف من أوبر",
importHint:"من تطبيق أوبر أو موقعه: الخصوصية ← نزّل بياناتك. هيوصلك ملف مضغوط فيه ملفات CSV. اختار ملف الرحلات أو الأرباح.",
chooseFile:"اختار الملف",colTime:"عمود الوقت",colFare:"عمود الأجرة",colPay:"عمود طريقة الدفع",colCash:"عمود الكاش المحصل",colDist:"عمود المسافة",colDur:"عمود المدة",colId:"عمود رقم الرحلة",colFee:"عمود عمولة أوبر",colStatus:"عمود حالة الرحلة",
none:"— مفيش —",distUnit:"وحدة المسافة",durUnit:"وحدة المدة",miles:"ميل",kmU:"كيلو",minU:"دقايق",secU:"ثواني",defaultPay:"لو مش معروف، اعتبرها",
preview:"معاينة",doImport:"استورد {n} رحلة",imported:"اتضاف {n} رحلة، واتجاهل {s} موجودين أو ناقصين",noRows:"ما لقيتش رحلات في الملف ده. اتأكد من الأعمدة.",
dupWarn:"ما تسجلش نفس الرحلات بإيدك كمان، عشان ما تتحسبش مرتين.",srcUber:"أوبر",
p_fare:"أجرة",p_promotion:"حافز",p_other:"تسوية",p_device_payment:"قسط جهاز",p_vehicle_payment:"قسط عربية",
pot_college:"الكلية",pot_self:"فلوس ليك إنت",pot_marriage:"الجواز",saveTitle:"حط فلوس على جنب",whichPot:"لأنهي حاجة؟",saveIn:"تحويش:",
potNote_college:"الكلية ليها ميعاد، فدي أول حاجة بعد القسط.",potNote_self:"دي فلوسك إنت. اصرفها على أي حاجة تبسطك، خروجة أو أكلة حلوة أو هدية لنفسك، ومش محتاج تسجلها مصروف.",potNote_marriage:"شوية كل يوم بيعملوا مبلغ كبير. خليها في مكان ما تلمسهوش.",
savingsTitle:"التحويش",selfReport:"حطيت لنفسك {a} ج في اليوم. ده مش تبذير، ده حقك عشان تكمل.",
gapTip:"متوسطك {a} ج في اليوم، وهدفك كله (القسط والتحويش) {g} ج. القسط الأول، وبعده الكلية، وبعدها فلوسك والجواز.",
selfTip:"ما تلغيش فلوسك إنت عشان توفر. لو اتزنقت قلل تحويش الجواز شوية الأول، وخلي لنفسك حاجة تفرحك.",
setMarriageTotal:"المبلغ المطلوب للجواز",setMarriageDate:"عايز تجمعه إمتى",setMarriageStart:"متحوش للجواز قبل ما تبدأ",setSelfDaily:"فلوس ليك إنت كل يوم"},
en:{dir:"ltr",app:"Driver Day Ledger",cur:"EGP",tabToday:"Today",tabCheck:"Trip check",tabReport:"Report",tabSettings:"Settings",
goalToday:"Today's goal",debt:"Daily debt",college:"College",stillNeed:"Still needed",covered:"Today's goal is covered",freeSpend:"Extra you can spend",
statusGood:"Day covered",statusDebtOnly:"Debt covered, savings not yet",statusShort:"Debt not covered yet",statusLoss:"Losing day: expenses beat income",
netToday:"Net profit today",cashHand:"Cash in your pocket",uberBal:"Uber balance",uberOwes:"Uber owes you",youOwe:"You owe Uber",even:"Even",
fares:"Fares",fee:"Uber fee",tips:"Tips",uberAdj:"Uber bonuses & charges",expenses:"Expenses",net:"Net",trips:"trips",
addCash:"+ Cash trip",addCard:"+ Card trip",addExp:"+ Expense",payDebt:"Paid home / gam3ya",saveCollege:"Put money aside",settle:"Uber settlement",
log:"Today's log",emptyLog:"Nothing logged today yet. After each trip, tap a button above. It takes two seconds.",
seeExample:"See an example day",exampleOn:"This is an example. Nothing is saved.",exitExample:"Close example",
fare:"Fare the rider paid",count:"Number of trips (if logging a total)",km:"Distance km",mins:"Time in minutes",tip:"Tip",amount:"Amount",
save:"Save",cancel:"Cancel",del:"Delete",cat:"Expense type",
c_fuel:"Fuel / gas",c_food:"Food & drinks",c_smoke:"Cigarettes",c_wash:"Car wash",c_maint:"Maintenance",c_phone:"Phone credit",c_park:"Parking & tolls",c_fine:"Traffic fine",c_other:"Other",
cashTrip:"Cash trip",cardTrip:"Card trip",expense:"Expense",debtPay:"Debt payment",collegeSave:"College savings",payout:"Uber paid me",payUber:"I paid Uber",
settleWhich:"What happened?",
checkTitle:"Is this trip worth it?",checkHint:"When you have time, or after a trip: enter the details to see if it was worth it.",offer:"Offered fare",pickupKm:"Distance to pickup km",tripKm:"Trip distance km",tripMin:"Total time in minutes",payType:"Payment",cash:"Cash",card:"Card",
youKeep:"You keep",perHour:"per hour",perKm:"per km",carCost:"Fuel and car wear",needHour:"Needed per hour to hit your goal",
vGood:"Good trip, take it",vOk:"OK if nothing better",vBad:"Loses money, skip if you can",cashNote:"If cash: you get the whole fare in hand, but the fee goes on what you owe Uber",
reportTitle:"Report",last7:"Last 7 days",last30:"Last 30 days",daysWorked:"Days worked",avgNet:"Average net per day",daysCovered:"Days that covered the debt",
whereMoney:"Where your money goes",bestHours:"Best hours to drive",bestHoursNote:"Average earned in each hour of the day. Dark bars are your top 3 hours.",
cashVsCard:"Cash vs card",collegeProg:"College",saved:"saved",daysLeft:"days left",perDayNeed:"Needed per day",advice:"Advice from your numbers",noData:"Not enough data yet. Log a few days and come back.",
setTitle:"Settings",setDebt:"Daily debt",setCollegeTotal:"College fees",setDeadline:"Payment deadline",setCollegeStart:"Already saved for college",
iosUber:"On iPhone: after you approve on Uber's page, if it opens in Safari, go back to the app from the home screen. It will show as connected.",
debt_home:"Home",debt_gameya:"Gam3ya",paidFor:"Paid:",whichDebt:"Paid for what?",setHome:"For the home, per day",setGameya:"For the gam3ya (savings circle), per day",
hello:"Hi {n}",notOwner:"This app is for its owner only. Sign in with the right account.",
setMinPerKm:"Minutes per km in traffic (until enough trips are logged)",
ruleTitle:"Quick accept rule",ruleLabel:"Multiply total km by",ruleHow:"When an offer shows: add the pickup distance and the trip distance, multiply by {g}. If the fare is higher, accept.",
ruleKm:"Total km",ruleGood:"Accept if fare is",ruleOk:"OK from",
ruleLearned:"Based on your trips: you average {m} minutes per km ({n} trips).",ruleDefault:"Based on {m} minutes per km. Log distance and time on your trips, and after 10 trips the number fits your own driving.",
ruleTip:"Screenshot this table and set it as the phone wallpaper, or stick it by the steering wheel. The number changes if your goal changes.",
setCommission:"Uber fee %",setCostKm:"Cost per km (fuel + wear)",setHours:"Hours driven per day",setStartBal:"Uber balance at start (negative if you owe)",setDayStart:"Work day starts at hour",
saveSettings:"Save settings",savedOk:"Saved",
syncCloud:"Saved to your account, visible on any phone.",syncLocal:"Saved on this phone only. (Database not connected.)",pendingN:"{n} items waiting for internet to upload.",
howData:"Once Uber approves the app, tap \"Connect Uber\" and trips come in by themselves. Until then: download your data file from Uber and load it with \"Import Uber file\", or log each trip by hand.",
lang:"عربي",feeNote:"For trips you log by hand, the fee is estimated from the % in Settings. Trips pulled from Uber use the real fee.",
dayLossTip:"{n} days had expenses bigger than income.",bigCatTip:"\"{c}\" takes {p}% of your fares. It's your biggest money leak.",
smokeTip:"Cigarettes alone cost {a} EGP in this period, about {d} EGP a day.",
cashOweTip:"You owe Uber {a} EGP from cash trips. Keep it in a separate pocket so it doesn't get spent.",
hourTip:"Your best time is {h}. Try to be on the road then.",collegeTip:"To make the college deadline you need {a} EGP a day. Put it aside as soon as you earn it.",
shortTip:"Your average is {a} EGP a day, below the debt ({d} EGP). You need more hours or better trips.",
okTip:"Your average covers the debt and all your savings. Keep it up.",
from:"of",perDayShort:"/day",hourFmt:"{h}:00",today:"Today",
loginTitle:"Sign in",email:"Email",password:"Password (at least 6 characters)",signIn:"Sign in",signUp:"Create account",signOut:"Sign out",
loginHint:"One account, open it from any phone or computer.",checkEmail:"We sent a confirmation email. Open it, tap the link, then sign in here.",
account:"Account",uberTitle:"Uber",uberNot:"Not connected to Uber.",uberOk:"Connected to Uber. Last pull: {t}",uberNever:"not yet",uberErr:"Last attempt failed: {e}",
connectUber:"Connect Uber",syncUber:"Pull my trips now",syncing:"Pulling…",synced:"Pulled {n} new items",uberNeedCloud:"Connecting Uber needs the database to be set up.",
importCsv:"Import Uber file (CSV)",exportJson:"Download a backup",importTitle:"Import a file from Uber",
importHint:"In the Uber app or website: Privacy > Download your data. You get a zip with CSV files. Pick the trips or earnings file.",
chooseFile:"Choose file",colTime:"Time column",colFare:"Fare column",colPay:"Payment method column",colCash:"Cash collected column",colDist:"Distance column",colDur:"Duration column",colId:"Trip ID column",colFee:"Uber fee column",colStatus:"Trip status column",
none:"— none —",distUnit:"Distance unit",durUnit:"Duration unit",miles:"miles",kmU:"km",minU:"minutes",secU:"seconds",defaultPay:"If unknown, count as",
preview:"Preview",doImport:"Import {n} trips",imported:"Added {n} trips, skipped {s} already there or incomplete",noRows:"No trips found in this file. Check the columns.",
dupWarn:"Don't also log these trips by hand, or they'll count twice.",srcUber:"Uber",
p_fare:"Fare",p_promotion:"Bonus",p_other:"Adjustment",p_device_payment:"Device payment",p_vehicle_payment:"Vehicle payment",
pot_college:"College",pot_self:"Money for you",pot_marriage:"Marriage",saveTitle:"Put money aside",whichPot:"For what?",saveIn:"Saved for:",
potNote_college:"College has a deadline, so it comes first after the debt.",potNote_self:"This is your money. Spend it on anything that makes you happy, an outing, a good meal, a gift for yourself. No need to log it as an expense.",potNote_marriage:"A little every day adds up to a big amount. Keep it somewhere you won't touch.",
savingsTitle:"Savings",selfReport:"You set aside {a} EGP a day for yourself. That's not waste, it's what keeps you going.",
gapTip:"Your average is {a} EGP a day, and your full goal (debt plus savings) is {g} EGP. Debt first, then college, then your money and marriage.",
selfTip:"Don't cut your own money to save more. If things get tight, lower marriage savings a bit first and keep something that makes you happy.",
setMarriageTotal:"Amount needed for marriage",setMarriageDate:"Save it by",setMarriageStart:"Already saved for marriage",setSelfDaily:"Money for you, per day"}
};
const CATS=["fuel","food","smoke","wash","maint","phone","park","fine","other"];
const DEF={homeDaily:600,gameyaDaily:300,collegeTotal:25000,collegeDeadline:"",collegeStart:0,marriageTotal:100000,marriageDeadline:"",marriageStart:0,selfDaily:50,
  commission:25,costPerKm:2,minPerKm:3,hours:10,startBalance:0,dayStart:4};
(function(){const d=new Date();d.setMonth(d.getMonth()+3);DEF.collegeDeadline=ymd(d);const m=new Date();m.setMonth(m.getMonth()+24);DEF.marriageDeadline=ymd(m);})();
const POTS=["college","self","marriage"];   // order = priority after the daily debt
function potOf(e){return POTS.includes(e.cat)?e.cat:"college"}
const POTCOLOR={college:"var(--card)",self:"var(--self)",marriage:"var(--marriage)"};
/* The daily 900 is two payments: the home (600) and the gam3ya, a savings circle (300). */
const DEBTS=["home","gameya"];
const DEBTCOLOR={home:"var(--accent)",gameya:"var(--gameya)"};
function debtOf(e){return DEBTS.includes(e.cat)?e.cat:"home"}
function debtDaily(k){return Math.max(0,n(S.settings[k+"Daily"]))}
function debtTotal(){return debtDaily("home")+debtDaily("gameya")}
/* Settings saved by older versions had one "dailyDebt": split it, keeping 300 for the gam3ya. */
function mergeSettings(saved){
  const s=Object.assign({},DEF,saved||{});
  if(saved&&saved.dailyDebt!=null&&saved.homeDaily==null){const d=n(saved.dailyDebt);s.gameyaDaily=Math.min(300,d);s.homeDaily=Math.max(0,d-s.gameyaDaily)}
  delete s.dailyDebt;return s;
}

/* ================= state ================= */
const CFG=window.DL_CONFIG||{};
const CLOUD=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase&&window.supabase.createClient);
const sb=CLOUD?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true}}):null;
let lang="ar";try{lang=localStorage.getItem("dl_lang")||"ar"}catch(e){}
const S={screen:"loading",user:null,settings:Object.assign({},DEF),entries:{},days:{},outbox:[],uber:null,
  demo:false,demoDays:null,tab:"today",range:7,busy:false,authMsg:""};

function t(k,vars){let s=(T[lang]&&T[lang][k])||T.en[k]||k;if(vars)for(const v in vars)s=s.split("{"+v+"}").join(vars[v]);return s}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]))}
function n(v){v=Number(v);return isFinite(v)?v:0}
function fmt(v){return Math.round(n(v)).toLocaleString("en-US")}
function money(v){return '<span class="num">'+fmt(v)+'</span> '+esc(t("cur"))}
function ymd(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function workDate(ts){return ymd(new Date(n(ts)-n(S.settings.dayStart)*3600e3))}
function todayKey(){return workDate(Date.now())}
function days(){return S.demo?S.demoDays:S.days}
function entriesOf(k){const d=days()[k];return d&&Array.isArray(d.entries)?d.entries:[]}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function val(id){const e=document.getElementById(id);return e?e.value:""}

/* ================= money model ================= */
function tripFee(e){return (e.fee!==null&&e.fee!==undefined&&e.fee!=="")?Math.abs(n(e.fee)):n(e.fare)*n(S.settings.commission)/100}
function dayStats(list){
  const r={fares:0,cashFares:0,cardFares:0,fee:0,cashFee:0,cardFee:0,tips:0,cashTips:0,cardTips:0,exp:0,byCat:{},debt:0,debtBy:{home:0,gameya:0},save:0,saveBy:{college:0,self:0,marriage:0},payout:0,payUber:0,adj:0,trips:0,cashTrips:0,cardTrips:0};
  for(const e of list){
    if(e.t==="trip"){const f=n(e.fare),fee=tripFee(e),tip=n(e.tip),c=Math.max(1,n(e.count)||1);
      r.fares+=f;r.fee+=fee;r.tips+=tip;r.trips+=c;
      if(e.pay==="cash"){r.cashFares+=f;r.cashFee+=fee;r.cashTips+=tip;r.cashTrips+=c}else{r.cardFares+=f;r.cardFee+=fee;r.cardTips+=tip;r.cardTrips+=c}}
    else if(e.t==="exp"){const a=n(e.amt);r.exp+=a;const c=CATS.includes(e.cat)?e.cat:"other";r.byCat[c]=(r.byCat[c]||0)+a}
    else if(e.t==="debt"){r.debt+=n(e.amt);r.debtBy[debtOf(e)]+=n(e.amt)}
    else if(e.t==="save"){r.save+=n(e.amt);r.saveBy[potOf(e)]+=n(e.amt)}
    else if(e.t==="payout")r.payout+=n(e.amt);
    else if(e.t==="payuber")r.payUber+=n(e.amt);
    else if(e.t==="uber")r.adj+=n(e.amt);   // Uber bonus (+) or charge (-), settled through the Uber balance
  }
  r.net=r.fares-r.fee+r.tips+r.adj-r.exp;
  r.cashHand=r.cashFares+r.cashTips-r.exp-r.debt-r.save-r.payUber;
  r.balDelta=(r.cardFares-r.cardFee+r.cardTips)-r.cashFee+r.adj-r.payout+r.payUber;
  return r;
}
function uberBalance(){let b=n(S.settings.startBalance);for(const k in days())b+=dayStats(entriesOf(k)).balDelta;return b}
/* A savings pot: college and marriage have a target and a date; "self" is a fixed amount per day. */
function potPlan(pot){
  const s=S.settings,tk=todayKey();let before=pot==="self"?0:n(s[pot+"Start"]),todaySave=0,allTime=0;
  for(const k in days()){const v=dayStats(entriesOf(k)).saveBy[pot];allTime+=v;if(k===tk)todaySave+=v;else before+=v}
  if(pot==="self"){const pd=Math.max(0,n(s.selfDaily));return {pot,saved:allTime,total:0,left:0,perDay:pd,todaySave,remaining:Math.max(0,pd-todaySave)}}
  const total=n(s[pot+"Total"]),end=new Date((s[pot+"Deadline"]||tk)+"T00:00:00"),start=new Date(tk+"T00:00:00");
  const left=Math.max(1,Math.round((end-start)/864e5)+1);
  return {pot,saved:before+todaySave,total,left,perDay:Math.ceil(Math.max(0,total-before)/left),todaySave,remaining:Math.max(0,total-before-todaySave)};
}
function collegePlan(){return potPlan("college")}
function dailyGoal(){const p={};let sum=debtTotal();for(const k of POTS){p[k]=potPlan(k);sum+=p[k].perDay}return {pots:p,total:Math.max(1,sum)}}

/* ================= storage ================= */
function cacheKey(){return "dl_cache_"+(S.user?S.user.id:"local")}
function rebuildDays(){
  const d={};
  for(const id in S.entries){const e=S.entries[id];const k=workDate(e.ts);(d[k]||(d[k]={entries:[]})).entries.push(e)}
  S.days=d;
}
function saveCache(){try{localStorage.setItem(cacheKey(),JSON.stringify({entries:S.entries,settings:S.settings,outbox:S.outbox,uber:S.uber}))}catch(e){}}
function loadCache(){
  S.entries={};S.outbox=[];S.settings=Object.assign({},DEF);S.uber=null;
  try{
    const x=JSON.parse(localStorage.getItem(cacheKey())||"null");
    if(!x&&!S.user){ // migrate data saved by the first version of the app
      const old=JSON.parse(localStorage.getItem("dl_data_v1")||"null");
      if(old&&old.days){for(const k in old.days)for(const e of old.days[k].entries||[]){if(e.min!=null&&e.mins==null)e.mins=e.min;delete e.min;S.entries[e.id]=e}
        S.settings=mergeSettings(old.settings)}
    }
    if(x){S.entries=x.entries||{};S.outbox=x.outbox||[];S.settings=mergeSettings(x.settings);S.uber=x.uber||null}
  }catch(e){}
  rebuildDays();
}
const COLS=["id","ts","t","pay","fare","fee","km","mins","tip","count","cat","amt","source","uber_id"];
function toRow(e){const r={user_id:S.user.id,day:workDate(e.ts)};for(const c of COLS)r[c]=(e[c]===undefined||e[c]==="")?null:e[c];if(!r.source)r.source="manual";return r}
function fromRow(r){const e={};for(const c of COLS)if(r[c]!==null&&r[c]!==undefined)e[c]=(["ts","fare","fee","km","mins","tip","count","amt"].includes(c))?Number(r[c]):r[c];return e}

function queue(op){S.outbox.push(op);saveCache();flush()}
let flushing=false;
function isNetErr(err){return !navigator.onLine||!err||!err.code||/fetch|network|timeout/i.test(String(err.message||""))}
async function flush(){
  if(!CLOUD||!S.user||flushing||S.demo)return;
  flushing=true;
  try{
    while(S.outbox.length){
      const op=S.outbox[0];let res;
      if(op.op==="up")res=await sb.from("entries").upsert(op.rows.map(toRow));
      else if(op.op==="del")res=await sb.from("entries").delete().eq("id",op.id);
      else if(op.op==="set")res=await sb.from("settings").upsert({user_id:S.user.id,data:S.settings,updated_at:new Date().toISOString()});
      if(res&&res.error){
        if(isNetErr(res.error))break;           // offline: keep it for later
        toast(String(res.error.message||"Error"));  // the server refused it: drop so the queue isn't stuck
      }
      S.outbox.shift();saveCache();
    }
  }catch(e){/* network failure: retry later */}
  flushing=false;render();
}
setInterval(()=>{if(S.outbox.length)flush()},30000);
window.addEventListener("online",flush);

async function fetchAll(){
  if(!CLOUD||!S.user)return;
  try{
    const rows=[];let from=0;
    for(;;){const {data,error}=await sb.from("entries").select("*").order("ts",{ascending:true}).range(from,from+999);
      if(error)throw error;rows.push(...data);if(data.length<1000)break;from+=1000}
    const map={};for(const r of rows)map[r.id]=fromRow(r);
    // keep changes that haven't reached the server yet
    for(const op of S.outbox){if(op.op==="up")for(const e of op.rows)map[e.id]=e;else if(op.op==="del")delete map[op.id]}
    S.entries=map;
    const st=await sb.from("settings").select("data").maybeSingle();
    if(!st.error&&st.data&&st.data.data&&!S.outbox.some(o=>o.op==="set")){S.settings=mergeSettings(st.data.data)}
    const ub=await sb.from("uber_status").select("*").maybeSingle();
    if(!ub.error)S.uber=ub.data||null;
    rebuildDays();saveCache();render();
  }catch(e){/* offline: keep the cached copy */}
}

/* ================= actions ================= */
function addEntries(list){
  if(S.demo){toast(t("exampleOn"));return}
  for(const e of list)S.entries[e.id]=e;
  rebuildDays();saveCache();render();
  if(CLOUD&&S.user)for(let i=0;i<list.length;i+=500)queue({op:"up",rows:list.slice(i,i+500)});
}
function addEntry(e){e.id=e.id||uid();e.ts=e.ts||Date.now();e.source=e.source||"manual";addEntries([e]);toast(t("savedOk"))}
function delEntry(id){
  if(S.demo)return;delete S.entries[id];rebuildDays();saveCache();render();
  if(CLOUD&&S.user)queue({op:"del",id:id});
}
function saveSettings(){
  for(const key in DEF){const el=document.getElementById("set_"+key);if(!el)continue;S.settings[key]=/Deadline$/.test(key)?el.value:n(el.value)}
  rebuildDays();saveCache();
  if(CLOUD&&S.user)queue({op:"set"});
  toast(t("savedOk"));render(true);
}
async function exportJson(){
  const name="driver-ledger-"+todayKey()+".json";
  const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),settings:S.settings,entries:Object.values(S.entries)},null,1)],{type:"application/json"});
  // iPhone: the share sheet lets him save to Files, WhatsApp, or email
  try{const file=new File([blob],name,{type:"application/json"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

/* ---- Uber API (through the Supabase server functions) ---- */
async function connectUber(){
  if(!CLOUD){toast(t("uberNeedCloud"));return}
  S.busy=true;render(true);
  const {data,error}=await sb.functions.invoke("uber-connect",{body:{action:"start",returnTo:location.origin+location.pathname}});
  S.busy=false;
  if(error||!data||!data.url){toast(String((error&&error.message)||"Error"));render(true);return}
  location.href=data.url;
}
async function syncUber(){
  if(!CLOUD){toast(t("uberNeedCloud"));return}
  await flush();
  S.busy=true;render(true);
  const {data,error}=await sb.functions.invoke("uber-sync",{body:{}});
  S.busy=false;
  if(error)toast(String(error.message||"Error"));else toast(t("synced",{n:fmt(data&&data.added)}));
  await fetchAll();render(true);
}

/* ================= views ================= */
function row(a,b){return '<div class="row"><span class="m">'+esc(a)+'</span><span>'+b+'</span></div>'}
function goalView(){
  const s=S.settings,st=dayStats(entriesOf(todayKey())),dg=dailyGoal();
  const debt=debtTotal(),goal=dg.total,net=st.net;
  const remain=Math.max(0,goal-net),extra=Math.max(0,net-goal);
  let pill;
  if(st.exp>0&&net<0)pill='<span class="pill bad">'+esc(t("statusLoss"))+'</span>';
  else if(net>=goal)pill='<span class="pill good">'+esc(t("statusGood"))+'</span>';
  else if(net>=debt)pill='<span class="pill warn">'+esc(t("statusDebtOnly"))+'</span>';
  else pill='<span class="pill bad">'+esc(t("statusShort"))+'</span>';
  // fill the bar part by part: home, gam3ya, then each savings pot in priority order
  const parts=DEBTS.map(k=>[k,debtDaily(k),DEBTCOLOR[k],"debt_"+k]).concat(POTS.map(k=>[k,dg.pots[k].perDay,POTCOLOR[k],"pot_"+k]));
  let left=Math.max(0,net),bar="",legend="";
  for(const [k,amt,col,label] of parts){const got=Math.min(left,amt);left-=got;
    bar+='<i style="width:'+(got/goal*100)+'%;background:'+col+'"></i>';
    legend+='<span><b style="background:'+col+'"></b>'+esc(t(label))+' '+money(amt)+'</span>'}
  return '<section class="panel goal" aria-labelledby="g1"><div class="top"><h2 id="g1">'+esc(t("goalToday"))+'</h2>'+pill+'</div>'+
   (remain>0?'<div><div class="label">'+esc(t("stillNeed"))+'</div><div class="big">'+money(remain)+'</div></div>'
            :'<div><div class="label">'+esc(t("covered"))+'</div><div class="big" style="color:var(--good)">+'+money(extra)+'</div><div class="note">'+esc(t("freeSpend"))+'</div></div>')+
   '<div class="bar" role="img" aria-label="'+Math.round(Math.min(100,Math.max(0,net)/goal*100))+'%">'+bar+'</div>'+
   '<div class="legend">'+legend+'<span>'+esc(t("net"))+' '+money(net)+' '+esc(t("from"))+' '+money(goal)+'</span></div></section>';
}
function todayView(){
  const st=dayStats(entriesOf(todayKey())),bal=uberBalance();
  let h=goalView();
  h+='<div class="tiles"><div class="tile cash"><span class="label" style="color:inherit">'+esc(t("cashHand"))+'</span><span class="v">'+money(st.cashHand)+'</span><span class="s">'+esc(t("today"))+'</span></div>'+
     '<div class="tile card"><span class="label" style="color:inherit">'+esc(t("uberBal"))+'</span><span class="v">'+money(Math.abs(bal))+'</span><span class="s">'+esc(bal>0.5?t("uberOwes"):bal<-0.5?t("youOwe"):t("even"))+'</span></div></div>';
  h+='<section class="panel"><div class="actions">'+
    '<button class="btn cash" data-act="sheet" data-k="cash">'+esc(t("addCash"))+'</button>'+
    '<button class="btn card" data-act="sheet" data-k="card">'+esc(t("addCard"))+'</button>'+
    '<button class="btn full" data-act="sheet" data-k="exp">'+esc(t("addExp"))+'</button>'+
    '<button class="btn" data-act="sheet" data-k="debt">'+esc(t("payDebt"))+'</button>'+
    '<button class="btn" data-act="sheet" data-k="save">'+esc(t("saveCollege"))+'</button>'+
    '<button class="btn ghost full small" data-act="sheet" data-k="settle">'+esc(t("settle"))+'</button></div>'+
    '<div class="chips">'+DEBTS.map(k=>{const due=debtDaily(k),paid=st.debtBy[k],done=due>0&&paid>=due;
      return '<span class="pill '+(done?"good":"warn")+'">'+esc(t("debt_"+k))+': '+(done?'✓ ':'')+'<span class="num">'+fmt(paid)+' / '+fmt(due)+'</span></span>'}).join("")+'</div></section>';
  h+='<section class="panel"><h2>'+esc(t("netToday"))+'</h2><div class="rows">'+
    row(t("fares")+' · '+st.trips+' '+t("trips"),money(st.fares))+row(t("fee"),'− '+money(st.fee))+
    (st.tips?row(t("tips"),'+ '+money(st.tips)):'')+(st.adj?row(t("uberAdj"),(st.adj<0?'− ':'+ ')+money(Math.abs(st.adj))):'')+
    row(t("expenses"),'− '+money(st.exp))+
    '<div class="row total"><span>'+esc(t("net"))+'</span><span>'+money(st.net)+'</span></div></div><p class="note">'+esc(t("feeNote"))+'</p></section>';
  h+='<section class="panel"><h2>'+esc(t("log"))+'</h2>'+logView()+'</section>';
  return h;
}
function logView(){
  const list=entriesOf(todayKey()).slice().sort((a,b)=>n(b.ts)-n(a.ts));
  if(!list.length)return '<p class="note">'+esc(t("emptyLog"))+'</p>'+(S.demo?'':'<button class="btn" data-act="demo">'+esc(t("seeExample"))+'</button>');
  return '<div class="log">'+list.map(e=>{
    let cls="move",ab="↗",title="",sub="",amt=0,sign="";
    const tm=new Date(n(e.ts)).toLocaleTimeString(lang==="ar"?"ar-EG":"en-GB",{hour:"2-digit",minute:"2-digit"});
    if(e.t==="trip"){cls=e.pay==="cash"?"cash":"card";ab=e.pay==="cash"?"$":"▭";title=t(e.pay==="cash"?"cashTrip":"cardTrip")+(n(e.count)>1?" ×"+n(e.count):"");amt=n(e.fare);sign="+";
      const bits=[];if(n(e.km))bits.push(fmt(e.km)+" km");if(n(e.mins))bits.push(fmt(e.mins)+" min");if(n(e.tip))bits.push(t("tip")+" "+fmt(e.tip));sub=bits.join(" · ")}
    else if(e.t==="exp"){cls="exp";ab="−";title=t("c_"+(CATS.includes(e.cat)?e.cat:"other"));amt=n(e.amt);sign="−"}
    else if(e.t==="uber"){title=t("p_"+(["fare","promotion","other","device_payment","vehicle_payment"].includes(e.cat)?e.cat:"other"));amt=Math.abs(n(e.amt));sign=n(e.amt)<0?"−":"+"}
    else if(e.t==="save"){title=t("saveIn")+" "+t("pot_"+potOf(e));amt=n(e.amt)}
    else if(e.t==="debt"){title=t("paidFor")+" "+t("debt_"+debtOf(e));amt=n(e.amt)}
    else{title=t({debt:"debtPay",payout:"payout",payuber:"payUber"}[e.t]||"other");amt=n(e.amt)}
    if(e.source&&e.source!=="manual")sub=(sub?sub+" · ":"")+t("srcUber");
    return '<div class="item"><span class="dot '+cls+'" aria-hidden="true">'+ab+'</span><span class="t">'+esc(title)+'<small>'+esc(tm+(sub?" · "+sub:""))+'</small></span><span>'+esc(sign)+money(amt)+'</span>'+
      (S.demo?'<span></span>':'<button class="x" data-act="del" data-id="'+esc(e.id)+'" aria-label="'+esc(t("del"))+'">×</button>')+'</div>';
  }).join("")+'</div>';
}

let ckPay="cash";
/* Minutes per km from his own logged trips (last 30 days), else the setting. */
function learnedMinPerKm(){
  const since=Date.now()-30*864e5;let km=0,mins=0,count=0;
  for(const id in S.entries){const e=S.entries[id];
    if(e.t==="trip"&&n(e.ts)>=since&&n(e.km)>0&&n(e.mins)>0&&!(n(e.count)>1)){km+=n(e.km);mins+=n(e.mins);count++}}
  return count>=10?{mpk:mins/km,count:count,learned:true}:{mpk:Math.max(.5,n(S.settings.minPerKm)||3),count:count,learned:false};
}
/* The one-glance rule: a trip is worth it if fare >= rate x total km (pickup + trip).
   From: keep = fare*(1-fee%) - km*costPerKm, time = km*minPerKm, and keep per hour >= what the goal needs per hour. */
function acceptRule(){
  const s=S.settings,need=dailyGoal().total/Math.max(1,n(s.hours)),L=learnedMinPerKm(),cut=Math.max(.05,1-n(s.commission)/100);
  const good=(need*L.mpk/60+n(s.costPerKm))/cut,ok=(.7*need*L.mpk/60+n(s.costPerKm))/cut;
  return {good:Math.ceil(good*2)/2,ok:Math.ceil(ok*2)/2,need,L};
}
function ruleView(){
  const r=acceptRule(),kms=[3,5,8,10,15,20,30];
  return '<section class="panel goal"><h1>'+esc(t("ruleTitle"))+'</h1>'+
   '<div><div class="label">'+esc(t("ruleLabel"))+'</div><div class="big">× <span class="num">'+esc(String(r.good))+'</span> <span style="font-size:1rem">'+esc(t("cur"))+'</span></div>'+
   '<p class="note">'+esc(t("ruleHow",{g:r.good}))+'</p></div>'+
   '<div class="scroll"><table class="pv rule"><thead><tr><th>'+esc(t("ruleKm"))+'</th><th style="color:var(--good)">'+esc(t("ruleGood"))+'</th><th style="color:var(--warn)">'+esc(t("ruleOk"))+'</th></tr></thead><tbody>'+
   kms.map(k=>'<tr><td class="num">'+k+' km</td><td class="num" style="color:var(--good);font-weight:700">'+fmt(Math.ceil(k*r.good/5)*5)+'+</td><td class="num" style="color:var(--warn)">'+fmt(Math.ceil(k*r.ok/5)*5)+'+</td></tr>').join("")+
   '</tbody></table></div>'+
   '<p class="note">'+esc(r.L.learned?t("ruleLearned",{m:r.L.mpk.toFixed(1),n:r.L.count}):t("ruleDefault",{m:r.L.mpk.toFixed(1)}))+'</p>'+
   '<p class="note">'+esc(t("ruleTip"))+'</p></section>';
}
function checkView(){
  return ruleView()+'<section class="panel"><h2>'+esc(t("checkTitle"))+'</h2><p class="note">'+esc(t("checkHint"))+'</p>'+
   '<label class="f">'+esc(t("offer"))+'<input id="ck_fare" inputmode="decimal" type="number" min="0" value="120"></label>'+
   '<div class="grid2"><label class="f">'+esc(t("pickupKm"))+'<input id="ck_pk" inputmode="decimal" type="number" min="0" value="3"></label>'+
   '<label class="f">'+esc(t("tripKm"))+'<input id="ck_km" inputmode="decimal" type="number" min="0" value="12"></label></div>'+
   '<label class="f">'+esc(t("tripMin"))+'<input id="ck_min" inputmode="decimal" type="number" min="1" value="35"></label>'+
   '<div class="seg" role="group" aria-label="'+esc(t("payType"))+'"><button data-act="ckpay" data-k="cash" aria-pressed="'+(ckPay==="cash")+'">'+esc(t("cash"))+'</button><button data-act="ckpay" data-k="card" aria-pressed="'+(ckPay==="card")+'">'+esc(t("card"))+'</button></div>'+
   '</section><div id="ck_out"></div>';
}
function runCheck(){
  const out=document.getElementById("ck_out");if(!out)return;
  const s=S.settings,fare=n(val("ck_fare")),km=n(val("ck_pk"))+n(val("ck_km")),min=Math.max(1,n(val("ck_min")));
  const fee=fare*n(s.commission)/100,car=km*n(s.costPerKm),keep=fare-fee-car;
  const perH=keep/min*60,perKm=km?keep/km:0;
  const need=dailyGoal().total/Math.max(1,n(s.hours));
  const cls=perH>=need?"good":perH>=need*.7?"warn":"bad";
  out.innerHTML='<section class="verdict '+cls+'" aria-live="polite"><span class="label" style="color:inherit">'+esc(t(cls==="good"?"vGood":cls==="warn"?"vOk":"vBad"))+'</span>'+
   '<span class="big">'+money(perH)+' <span style="font-size:1rem">'+esc(t("perHour"))+'</span></span></section>'+
   '<section class="panel"><div class="rows">'+row(t("offer"),money(fare))+row(t("fee"),'− '+money(fee))+row(t("carCost")+" ("+fmt(km)+" km)",'− '+money(car))+
   '<div class="row total"><span>'+esc(t("youKeep"))+'</span><span>'+money(keep)+'</span></div></div>'+
   '<div class="rows">'+row(t("perKm"),money(perKm))+row(t("needHour"),money(need))+'</div>'+
   (ckPay==="cash"?'<p class="note">'+esc(t("cashNote"))+' (− '+esc(fmt(fee))+' '+esc(t("cur"))+')</p>':'')+'</section>';
}

function reportView(){
  const tk=todayKey(),s=S.settings,keys=[],end=new Date(tk+"T00:00:00");
  for(let i=0;i<S.range;i++){const d=new Date(end);d.setDate(d.getDate()-i);keys.push(ymd(d))}
  let worked=0,covered=0,loss=0,sumNet=0;const agg=dayStats([]);
  const hours=new Array(24).fill(0),hourDays=Array.from({length:24},()=>new Set());
  for(const k of keys){const l=entriesOf(k);const st=dayStats(l);if(!st.trips&&!st.exp)continue;
    worked++;sumNet+=st.net;if(st.net>=debtTotal())covered++;if(st.net<0)loss++;
    for(const f in agg)if(typeof agg[f]==="number")agg[f]+=st[f];
    for(const c in st.byCat)agg.byCat[c]=(agg.byCat[c]||0)+st.byCat[c];
    for(const e of l)if(e.t==="trip"&&!(n(e.count)>1)){const h=new Date(n(e.ts)).getHours();hours[h]+=n(e.fare)-tripFee(e)+n(e.tip);hourDays[h].add(k)}}
  let h='<section class="panel"><h1>'+esc(t("reportTitle"))+'</h1>'+
   '<div class="seg" role="group"><button data-act="range" data-k="7" aria-pressed="'+(S.range===7)+'">'+esc(t("last7"))+'</button><button data-act="range" data-k="30" aria-pressed="'+(S.range===30)+'">'+esc(t("last30"))+'</button></div></section>';
  const cp=collegePlan(),dg=dailyGoal();
  const colPanel='<section class="panel"><h2>'+esc(t("savingsTitle"))+'</h2>'+POTS.map(k=>{const p=dg.pots[k];
    if(k==="self")return '<div class="rows"><div class="row"><span><b style="color:'+POTCOLOR[k]+'">●</b> '+esc(t("pot_self"))+'</span><span>'+money(p.saved)+'</span></div>'+
      '<p class="note">'+esc(t("selfReport",{a:fmt(p.perDay)}))+'</p></div>';
    const pct=p.total?Math.min(100,p.saved/p.total*100):0;
    return '<div style="display:flex;flex-direction:column;gap:6px"><div class="top"><span><b style="color:'+POTCOLOR[k]+'">●</b> '+esc(t("pot_"+k))+'</span><span class="label">'+esc(fmt(p.left))+' '+esc(t("daysLeft"))+'</span></div>'+
      '<div><span class="num" style="font-size:1.3rem;font-weight:700">'+fmt(p.saved)+'</span> <span class="note">'+esc(t("from"))+' '+esc(fmt(p.total))+' '+esc(t("cur"))+'</span></div>'+
      '<div class="bar"><i style="width:'+pct+'%;background:'+POTCOLOR[k]+'"></i></div><div class="rows">'+row(t("perDayNeed"),money(p.perDay))+'</div></div>';
  }).join("")+'</section>';
  if(!worked)return h+colPanel+'<section class="panel"><p class="note">'+esc(t("noData"))+'</p>'+(S.demo?'':'<button class="btn" data-act="demo">'+esc(t("seeExample"))+'</button>')+'</section>';
  const avg=sumNet/worked;
  h+='<div class="tiles"><div class="tile wide"><span class="label">'+esc(t("avgNet"))+'</span><span class="v">'+money(avg)+'</span><span class="s note">'+esc(t("daysWorked"))+': '+worked+' · '+esc(t("daysCovered"))+': '+covered+'/'+worked+'</span></div></div>';
  const cats=Object.keys(agg.byCat).sort((a,b)=>agg.byCat[b]-agg.byCat[a]);
  const mx=Math.max(1,agg.fee,...cats.map(c=>agg.byCat[c]));
  h+='<section class="panel"><h2>'+esc(t("whereMoney"))+'</h2><div class="rows" style="gap:8px">'+
    [["__fee",agg.fee]].concat(cats.map(c=>[c,agg.byCat[c]])).map(([c,v])=>'<div class="catbar"><span>'+esc(c==="__fee"?t("fee"):t("c_"+c))+'</span><span class="track"><i style="width:'+(v/mx*100)+'%;'+(c==="__fee"?"background:var(--card)":"")+'"></i></span><span class="num" style="text-align:end">'+fmt(v)+'</span></div>').join("")+
    '</div><p class="note">'+esc(t("fares"))+': '+esc(fmt(agg.fares))+' '+esc(t("cur"))+'</p></section>';
  const cashP=agg.fares?agg.cashFares/agg.fares*100:0;
  h+='<section class="panel"><h2>'+esc(t("cashVsCard"))+'</h2><div class="bar" style="height:16px"><i style="width:'+cashP+'%;background:var(--cash)"></i><i style="width:'+(100-cashP)+'%;background:var(--card)"></i></div>'+
    '<div class="legend"><span><b style="background:var(--cash)"></b>'+esc(t("cash"))+' '+money(agg.cashFares)+' ('+Math.round(cashP)+'%)</span><span><b style="background:var(--card)"></b>'+esc(t("card"))+' '+money(agg.cardFares)+' ('+Math.round(100-cashP)+'%)</span></div></section>';
  const avgH=hours.map((v,i)=>hourDays[i].size?v/hourDays[i].size:0),hm=Math.max(1,...avgH);
  const top=avgH.map((v,i)=>[v,i]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
  if(top.length)h+='<section class="panel"><h2>'+esc(t("bestHours"))+'</h2><div class="hours" role="img" aria-label="'+esc(top.map(x=>x+":00").join(", "))+'">'+avgH.map((v,i)=>'<i class="'+(top.includes(i)?"top":"")+'" style="height:'+(v/hm*100)+'%" title="'+i+':00 · '+fmt(v)+'"></i>').join("")+'</div>'+
     '<div class="hlab"><span>0</span><span>4</span><span>8</span><span>12</span><span>16</span><span>20</span></div><p class="note">'+esc(t("bestHoursNote"))+'</p></section>';
  h+=colPanel;
  const tips=[];
  if(avg<debtTotal())tips.push(t("shortTip",{a:fmt(avg),d:fmt(debtTotal())}));
  else if(avg>=dg.total)tips.push(t("okTip"));
  else tips.push(t("gapTip",{a:fmt(avg),g:fmt(dg.total)}));
  if(cats.length){const c=cats[0],p=Math.round(agg.byCat[c]/Math.max(1,agg.fares)*100);if(p>=5)tips.push(t("bigCatTip",{c:t("c_"+c),p:p}))}
  if(agg.byCat.smoke)tips.push(t("smokeTip",{a:fmt(agg.byCat.smoke),d:fmt(agg.byCat.smoke/worked)}));
  if(loss)tips.push(t("dayLossTip",{n:loss}));
  const bal=uberBalance();if(bal<-50)tips.push(t("cashOweTip",{a:fmt(-bal)}));
  if(top.length)tips.push(t("hourTip",{h:top.slice().sort((a,b)=>a-b).map(x=>t("hourFmt",{h:x})).join(lang==="ar"?"، ":", ")}));
  if(cp.remaining>0)tips.push(t("collegeTip",{a:fmt(cp.perDay)}));
  if(dg.pots.self.perDay>0)tips.push(t("selfTip"));
  h+='<section class="panel"><h2>'+esc(t("advice"))+'</h2><ul class="tipbox">'+tips.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></section>';
  return h;
}

function settingsView(){
  const s=S.settings;
  const f=(id,label,type,v)=>'<label class="f">'+esc(label)+'<input id="set_'+id+'" type="'+type+'" '+(type==="number"?'inputmode="decimal"':'')+' value="'+esc(v)+'"></label>';
  let h='<section class="panel"><div class="top"><h1>'+esc(t("setTitle"))+'</h1></div>'+
   '<p class="note">'+esc(CLOUD?t("syncCloud"):t("syncLocal"))+'</p>'+(S.outbox.length?'<p class="pill warn">'+esc(t("pendingN",{n:S.outbox.length}))+'</p>':'')+
   '<div class="grid2">'+f("homeDaily",t("setHome"),"number",s.homeDaily)+f("gameyaDaily",t("setGameya"),"number",s.gameyaDaily)+'</div>'+
   f("hours",t("setHours"),"number",s.hours)+
   '<div class="grid2">'+f("collegeTotal",t("setCollegeTotal"),"number",s.collegeTotal)+f("collegeDeadline",t("setDeadline"),"date",s.collegeDeadline)+'</div>'+
   f("collegeStart",t("setCollegeStart"),"number",s.collegeStart)+
   '<div class="grid2">'+f("marriageTotal",t("setMarriageTotal"),"number",s.marriageTotal)+f("marriageDeadline",t("setMarriageDate"),"date",s.marriageDeadline)+'</div>'+
   '<div class="grid2">'+f("marriageStart",t("setMarriageStart"),"number",s.marriageStart)+f("selfDaily",t("setSelfDaily"),"number",s.selfDaily)+'</div>'+
   '<div class="grid2">'+f("commission",t("setCommission"),"number",s.commission)+f("costPerKm",t("setCostKm"),"number",s.costPerKm)+'</div>'+
   f("minPerKm",t("setMinPerKm"),"number",s.minPerKm)+
   '<div class="grid2">'+f("startBalance",t("setStartBal"),"number",s.startBalance)+f("dayStart",t("setDayStart"),"number",s.dayStart)+'</div>'+
   '<button class="btn primary" data-act="saveset"'+(S.demo?' disabled':'')+'>'+esc(t("saveSettings"))+'</button></section>';
  // Uber
  const u=S.uber;let status=t("uberNot");
  if(u&&u.connected)status=t("uberOk",{t:u.last_sync?new Date(u.last_sync).toLocaleString(lang==="ar"?"ar-EG":"en-GB"):t("uberNever")});
  h+='<section class="panel"><h2>'+esc(t("uberTitle"))+'</h2><p class="note">'+esc(CLOUD?status:t("uberNeedCloud"))+'</p>'+
   (u&&u.last_error?'<p class="pill bad">'+esc(t("uberErr",{e:u.last_error}))+'</p>':'')+
   '<div class="actions">'+
   (CLOUD?(u&&u.connected?'<button class="btn primary full" data-act="uberSync"'+(S.busy?' disabled':'')+'>'+esc(S.busy?t("syncing"):t("syncUber"))+'</button>'
                         :'<button class="btn primary full" data-act="uberConnect"'+(S.busy?' disabled':'')+'>'+esc(t("connectUber"))+'</button>'):'')+
   '<button class="btn full" data-act="import">'+esc(t("importCsv"))+'</button>'+
   '<button class="btn ghost full small" data-act="export">'+esc(t("exportJson"))+'</button></div>'+
   (CLOUD&&!(u&&u.connected)?'<p class="note">'+esc(t("iosUber"))+'</p>':'')+
   '<p class="note">'+esc(t("howData"))+'</p></section>';
  if(CLOUD&&S.user)h+='<section class="panel"><h2>'+esc(t("account"))+'</h2><div class="top"><span class="note">'+esc(S.user.email||"")+'</span><button class="btn small" data-act="signout">'+esc(t("signOut"))+'</button></div></section>';
  return h;
}

function loginView(){
  return '<header class="top"><div><h1>'+esc(t("app"))+'</h1></div><button class="btn small" data-act="lang">'+esc(t("lang"))+'</button></header>'+
   '<form class="panel" id="loginForm"><h2>'+esc(t("loginTitle"))+'</h2><p class="note">'+esc(t("loginHint"))+'</p>'+
   '<label class="f">'+esc(t("email"))+'<input id="li_email" type="email" autocomplete="email" required></label>'+
   '<label class="f">'+esc(t("password"))+'<input id="li_pw" type="password" autocomplete="current-password" minlength="6" required></label>'+
   (S.authMsg?'<p class="pill warn">'+esc(S.authMsg)+'</p>':'')+
   '<button class="btn primary" type="submit" data-mode="in">'+esc(t("signIn"))+'</button></form>';
}

const ICONS={today:'<rect x="3" y="5" width="18" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" fill="none"/>',
check:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12.5l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
report:'<path d="M5 20V11M12 20V5M19 20v-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
settings:'<circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};

function render(force){
  document.documentElement.lang=lang;document.documentElement.dir=T[lang].dir;
  const main=document.getElementById("main"),nav=document.getElementById("tabsNav");
  if(S.screen==="login"){nav.hidden=true;if(force||!document.getElementById("loginForm"))main.innerHTML=loginView();return}
  if(S.screen==="loading"){nav.hidden=true;main.innerHTML='<p class="note">…</p>';return}
  nav.hidden=false;
  const tabs=[["today","tabToday"],["check","tabCheck"],["report","tabReport"],["settings","tabSettings"]];
  document.getElementById("tabs").innerHTML=tabs.map(([k,l])=>'<button class="tab" role="tab" data-act="tab" data-k="'+k+'" aria-selected="'+(S.tab===k)+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[k]+'</svg>'+esc(t(l))+'</button>').join("");
  // don't wipe inputs while the person is typing on the trip check or settings screens
  if(!force&&((S.tab==="check"&&document.getElementById("ck_fare"))||(S.tab==="settings"&&document.getElementById("set_homeDaily"))))return;
  const date=new Date(todayKey()+"T12:00:00").toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"long",day:"numeric",month:"long"});
  let h='<header class="top"><div><h1>'+esc(CFG.ownerName?t("hello",{n:CFG.ownerName}):t("app"))+'</h1><small>'+esc(date)+'</small></div><button class="btn small" data-act="lang">'+esc(t("lang"))+'</button></header>';
  if(S.demo)h+='<div class="banner"><span>'+esc(t("exampleOn"))+'</span><button class="btn small" data-act="undemo">'+esc(t("exitExample"))+'</button></div>';
  else if(S.outbox.length&&!navigator.onLine)h+='<div class="banner">'+esc(t("pendingN",{n:S.outbox.length}))+'</div>';
  if(S.tab==="today")h+=todayView();else if(S.tab==="check")h+=checkView();else if(S.tab==="report")h+=reportView();else h+=settingsView();
  main.innerHTML=h;
  if(S.tab==="check")runCheck();
}

/* ================= add sheet ================= */
let sheetKind=null,expCat="fuel",settleKind="payout",savePot="college",debtKind="home";
function debtLeftToday(k){return Math.max(0,debtDaily(k)-dayStats(entriesOf(todayKey())).debtBy[k])}
function openSheet(k){
  sheetKind=k;const cp=collegePlan();let body="",title="";
  if(k==="cash"||k==="card"){title=t(k==="cash"?"cashTrip":"cardTrip");
    body='<label class="f">'+esc(t("fare"))+'<input id="sh_fare" type="number" inputmode="decimal" min="0" step="any" required></label>'+
     '<div class="grid2"><label class="f">'+esc(t("km"))+'<input id="sh_km" type="number" inputmode="decimal" min="0" step="any"></label><label class="f">'+esc(t("mins"))+'<input id="sh_min" type="number" inputmode="decimal" min="0" step="any"></label></div>'+
     '<div class="grid2"><label class="f">'+esc(t("tip"))+'<input id="sh_tip" type="number" inputmode="decimal" min="0" step="any"></label><label class="f">'+esc(t("count"))+'<input id="sh_count" type="number" inputmode="numeric" min="1" value="1"></label></div>';}
  else if(k==="exp"){title=t("expense");
    body='<div class="label">'+esc(t("cat"))+'</div><div class="chips" role="group">'+CATS.map(c=>'<button type="button" class="chip" data-act="cat" data-k="'+c+'" aria-pressed="'+(c===expCat)+'">'+esc(t("c_"+c))+'</button>').join("")+'</div>'+
     '<label class="f">'+esc(t("amount"))+'<input id="sh_amt" type="number" inputmode="decimal" min="0" step="any" required></label>';}
  else if(k==="debt"){title=t("debtPay");
    body='<div class="label">'+esc(t("whichDebt"))+'</div><div class="chips" role="group">'+DEBTS.map(d=>'<button type="button" class="chip" data-act="debtk" data-k="'+d+'" aria-pressed="'+(d===debtKind)+'">'+esc(t("debt_"+d))+'</button>').join("")+'</div>'+
     '<label class="f">'+esc(t("amount"))+'<input id="sh_amt" type="number" inputmode="decimal" min="0" step="any" value="'+esc(debtLeftToday(debtKind)||"")+'" required></label>';}
  else if(k==="save"){title=t("saveTitle");
    body='<div class="label">'+esc(t("whichPot"))+'</div><div class="chips" role="group">'+POTS.map(p=>'<button type="button" class="chip" data-act="pot" data-k="'+p+'" aria-pressed="'+(p===savePot)+'">'+esc(t("pot_"+p))+'</button>').join("")+'</div>'+
     '<label class="f">'+esc(t("amount"))+'<input id="sh_amt" type="number" inputmode="decimal" min="0" step="any" value="'+esc(potPlan(savePot).perDay>0?Math.max(0,potPlan(savePot).perDay-potPlan(savePot).todaySave):"")+'" required></label>'+
     '<p class="note" id="potNote">'+esc(t("potNote_"+savePot))+'</p>';}
  else if(k==="settle"){title=t("settle");
    body='<div class="label">'+esc(t("settleWhich"))+'</div><div class="seg" role="group"><button type="button" data-act="settlek" data-k="payout" aria-pressed="'+(settleKind==="payout")+'">'+esc(t("payout"))+'</button><button type="button" data-act="settlek" data-k="payuber" aria-pressed="'+(settleKind==="payuber")+'">'+esc(t("payUber"))+'</button></div>'+
     '<label class="f">'+esc(t("amount"))+'<input id="sh_amt" type="number" inputmode="decimal" min="0" step="any" required></label>';}
  else if(k==="import"){openImport();return}
  showSheet(title,body,true);
}
function showSheet(title,body,withSave){
  document.getElementById("sheet").innerHTML='<div class="sheet-bg" data-act="close"><form class="sheet" id="sh_form" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><h2>'+esc(title)+'</h2>'+body+
    (withSave?'<div class="grid2"><button type="button" class="btn" data-act="close">'+esc(t("cancel"))+'</button><button type="submit" class="btn primary">'+esc(t("save"))+'</button></div>':'')+'</form></div>';
  document.getElementById("sheet").dir=T[lang].dir;
  const first=document.querySelector("#sh_form input");if(first)setTimeout(()=>first.focus(),30);
}
function closeSheet(){document.getElementById("sheet").innerHTML="";sheetKind=null;IMP=null}
function submitSheet(){
  const k=sheetKind;
  if(k==="cash"||k==="card"){const fare=n(val("sh_fare"));if(fare<=0)return;
    addEntry({t:"trip",pay:k,fare:fare,km:n(val("sh_km"))||null,mins:n(val("sh_min"))||null,tip:n(val("sh_tip"))||null,count:Math.max(1,Math.round(n(val("sh_count"))||1))});}
  else if(k==="import"){doImport();return}
  else{const a=n(val("sh_amt"));if(a<=0)return;
    if(k==="exp")addEntry({t:"exp",cat:expCat,amt:a});
    else if(k==="debt")addEntry({t:"debt",cat:debtKind,amt:a});
    else if(k==="save")addEntry({t:"save",cat:savePot,amt:a});
    else if(k==="settle")addEntry({t:settleKind,amt:a});}
  closeSheet();
}

/* ================= CSV import ================= */
let IMP=null; // {headers, rows, map:{role:index}, distUnit, durUnit, defPay}
const ROLES=[["time","colTime"],["fare","colFare"],["pay","colPay"],["cash","colCash"],["dist","colDist"],["dur","colDur"],["id","colId"],["fee","colFee"],["status","colStatus"]];
function parseCSV(text){
  text=text.replace(/^﻿/,"");
  const first=text.split(/\r?\n/)[0]||"";const delim=(first.split(";").length>first.split(",").length)?";":",";
  const rows=[];let row=[],cell="",q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;else if(c===delim){row.push(cell);cell=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(cell);cell="";if(row.some(x=>x!==""))rows.push(row);row=[]}
    else cell+=c}
  row.push(cell);if(row.some(x=>x!==""))rows.push(row);
  return {headers:(rows.shift()||[]).map(h=>h.trim()),rows:rows};
}
function guessMap(headers){
  const m={},L=headers.map(h=>h.toLowerCase());
  const find=(re,not)=>{const i=L.findIndex(h=>re.test(h)&&!(not&&not.test(h)));return i<0?-1:i};
  m.time=find(/(begin|start|request|pickup).*(time|date)|^(date|time|timestamp)|trip.?date|تاريخ|وقت/);
  if(m.time<0)m.time=find(/time|date/);
  m.fare=find(/(fare|total|earning|amount|المبلغ|الأجرة|السعر)/,/fee|tax|toll|cash.?coll|service|surge|tip/);
  m.pay=find(/payment|pay.?type|method|طريقة/);
  m.cash=find(/cash.?coll|cash_collected|collected/);
  m.dist=find(/distance|km|mile|مسافة/);
  m.dur=find(/duration|minutes|المدة/);
  m.id=find(/trip.?(id|uuid)|^uuid$|payment.?id|^id$/);
  m.fee=find(/service.?fee|commission|uber.?fee|عمولة/);
  m.status=find(/status|حالة/);
  return m;
}
function arabicDigits(s){return String(s).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/٬/g,",")}
function parseNum(s){if(s==null)return NaN;s=arabicDigits(s).replace(/[^\d.,\-]/g,"");if(s.indexOf(",")>=0&&s.indexOf(".")<0&&/,\d{1,2}$/.test(s))s=s.replace(",",".");return parseFloat(s.replace(/,/g,""))}
function parseTime(s){
  if(s==null||s==="")return NaN;s=arabicDigits(s).trim();
  if(/^\d{9,13}(\.\d+)?$/.test(s)){const v=parseFloat(s);return v>1e12?v:v*1000}
  let v=Date.parse(s.replace(" +0000 UTC","Z").replace(" UTC","Z"));if(!isNaN(v))return v;
  const m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})(?:[ T,]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm|ص|م)?)?/i);
  if(m){let y=+m[3];if(y<100)y+=2000;let h=+(m[4]||0);const ap=(m[7]||"").toLowerCase();if((ap==="pm"||ap==="م")&&h<12)h+=12;if((ap==="am"||ap==="ص")&&h===12)h=0;
    return new Date(y,+m[2]-1,+m[1],h,+(m[5]||0),+(m[6]||0)).getTime()}
  return NaN;
}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function importRows(){
  const out=[],m=IMP.map;let skipped=0;
  const known=new Set(Object.values(S.entries).map(e=>e.uber_id).filter(Boolean));
  for(const r of IMP.rows){
    const g=i=>i>=0?r[i]:undefined;
    if(m.status>=0&&/cancel|ملغ/i.test(g(m.status)||"")){skipped++;continue}
    const ts=parseTime(g(m.time)),fare=Math.abs(parseNum(g(m.fare)));
    if(!isFinite(ts)||!(fare>0)){skipped++;continue}
    let pay=IMP.defPay;
    if(m.pay>=0)pay=/cash|كاش|نقد/i.test(g(m.pay)||"")?"cash":"card";
    else if(m.cash>=0)pay=parseNum(g(m.cash))>0?"cash":"card";
    let km=m.dist>=0?parseNum(g(m.dist)):NaN;if(isFinite(km)&&IMP.distUnit==="mi")km*=1.609344;
    let mins=m.dur>=0?parseNum(g(m.dur)):NaN;if(isFinite(mins)&&IMP.durUnit==="sec")mins/=60;
    const fee=m.fee>=0?Math.abs(parseNum(g(m.fee))):NaN;
    const raw=m.id>=0&&g(m.id)?String(g(m.id)).trim():"csv-"+hashStr(ts+"|"+fare+"|"+pay);
    const uberId=raw.replace(/[^A-Za-z0-9_\-]/g,"").slice(0,80)||("csv-"+hashStr(raw));
    if(known.has(uberId)){skipped++;continue}
    known.add(uberId);
    out.push({id:"uber_"+uberId,t:"trip",pay:pay,fare:Math.round(fare*100)/100,fee:isFinite(fee)?Math.round(fee*100)/100:null,
      km:isFinite(km)?Math.round(km*10)/10:null,mins:isFinite(mins)?Math.round(mins):null,count:1,ts:ts,source:"uber_csv",uber_id:uberId});
  }
  return {out,skipped};
}
function openImport(){
  sheetKind="import";IMP=null;
  showSheet(t("importTitle"),'<p class="note">'+esc(t("importHint"))+'</p><label class="f">'+esc(t("chooseFile"))+'<input id="imp_file" type="file" accept=".csv,text/csv"></label><div id="imp_body"></div>',false);
}
function renderImport(){
  const b=document.getElementById("imp_body");if(!b||!IMP)return;
  const opt=(role)=>'<option value="-1">'+esc(t("none"))+'</option>'+IMP.headers.map((h,i)=>'<option value="'+i+'"'+(IMP.map[role]===i?' selected':'')+'>'+esc(h)+'</option>').join("");
  const {out,skipped}=importRows();
  const pv=out.slice(0,5);
  b.innerHTML='<div class="grid2">'+ROLES.map(([r,l])=>'<label class="f">'+esc(t(l))+'<select data-imp="'+r+'">'+opt(r)+'</select></label>').join("")+'</div>'+
   '<div class="grid2"><label class="f">'+esc(t("distUnit"))+'<select data-impu="distUnit"><option value="km"'+(IMP.distUnit==="km"?" selected":"")+'>'+esc(t("kmU"))+'</option><option value="mi"'+(IMP.distUnit==="mi"?" selected":"")+'>'+esc(t("miles"))+'</option></select></label>'+
   '<label class="f">'+esc(t("durUnit"))+'<select data-impu="durUnit"><option value="min"'+(IMP.durUnit==="min"?" selected":"")+'>'+esc(t("minU"))+'</option><option value="sec"'+(IMP.durUnit==="sec"?" selected":"")+'>'+esc(t("secU"))+'</option></select></label></div>'+
   '<label class="f">'+esc(t("defaultPay"))+'<select data-impu="defPay"><option value="card"'+(IMP.defPay==="card"?" selected":"")+'>'+esc(t("card"))+'</option><option value="cash"'+(IMP.defPay==="cash"?" selected":"")+'>'+esc(t("cash"))+'</option></select></label>'+
   '<h3>'+esc(t("preview"))+'</h3>'+
   (pv.length?'<div class="scroll"><table class="pv"><thead><tr><th>'+esc(t("colTime"))+'</th><th>'+esc(t("fare"))+'</th><th>'+esc(t("payType"))+'</th><th>km</th><th>min</th><th>'+esc(t("fee"))+'</th></tr></thead><tbody>'+
     pv.map(e=>'<tr><td>'+esc(new Date(e.ts).toLocaleString("en-GB"))+'</td><td class="num">'+esc(fmt(e.fare))+'</td><td>'+esc(t(e.pay))+'</td><td class="num">'+esc(e.km==null?"":e.km)+'</td><td class="num">'+esc(e.mins==null?"":e.mins)+'</td><td class="num">'+esc(e.fee==null?"":e.fee)+'</td></tr>').join("")+'</tbody></table></div>'
     :'<p class="pill bad">'+esc(t("noRows"))+'</p>')+
   '<p class="note">'+esc(t("dupWarn"))+'</p>'+
   '<div class="grid2"><button type="button" class="btn" data-act="close">'+esc(t("cancel"))+'</button><button type="submit" class="btn primary"'+(out.length?'':' disabled')+'>'+esc(t("doImport",{n:out.length}))+'</button></div>';
}
function doImport(){
  if(!IMP)return;const {out,skipped}=importRows();
  if(out.length)addEntries(out);
  closeSheet();toast(t("imported",{n:out.length,s:skipped}));
}

/* ================= example data (memory only) ================= */
function makeDemo(){
  const out={},end=new Date(todayKey()+"T00:00:00");let seed=7;const r=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(let i=0;i<10;i++){if(i===4)continue;const d=new Date(end);d.setDate(d.getDate()-i);const list=[];
    const at=(h,m)=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,m).getTime();
    const startH=i===0?8:7+Math.floor(r()*3),endH=i===0?16:startH+9+Math.floor(r()*3);
    for(let h=startH;h<endH;h++){const busy=(h>=8&&h<=10)||(h>=16&&h<=20)?2:1;
      for(let j=0;j<busy;j++){const pay=r()<.6?"cash":"card",km=4+Math.floor(r()*14);
        list.push({id:uid(),t:"trip",pay:pay,fare:Math.round(km*(11+r()*5)+25),km:km,mins:km*3+8,tip:r()<.15?10:0,count:1,ts:at(h,Math.floor(r()*50))})}}
    list.push({id:uid(),t:"exp",cat:"fuel",amt:250+Math.round(r()*100),ts:at(startH,5)});
    list.push({id:uid(),t:"exp",cat:"food",amt:90+Math.round(r()*60),ts:at(13,20)});
    list.push({id:uid(),t:"exp",cat:"smoke",amt:75,ts:at(11,0)});
    if(r()<.3)list.push({id:uid(),t:"exp",cat:"wash",amt:60,ts:at(9,0)});
    if(i>0){list.push({id:uid(),t:"debt",cat:"home",amt:600,ts:at(21,0)});list.push({id:uid(),t:"debt",cat:"gameya",amt:300,ts:at(21,1)})}
    if(i>0&&r()<.6)list.push({id:uid(),t:"save",cat:"college",amt:200,ts:at(21,5)});
    if(i>0&&r()<.7)list.push({id:uid(),t:"save",cat:"self",amt:50,ts:at(21,6)});
    if(i>0&&r()<.4)list.push({id:uid(),t:"save",cat:"marriage",amt:100,ts:at(21,7)});
    out[ymd(d)]={entries:list}}
  return out;
}

/* ================= events ================= */
let toastTimer;
function toast(m){const e=document.getElementById("toast");e.textContent=m;e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{e.hidden=true},2200)}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,k=b.dataset.k;
  if(a==="close"){if(ev.target===b||b.tagName==="BUTTON")closeSheet();return}
  if(a==="tab"){S.tab=k;render(true);window.scrollTo(0,0)}
  else if(a==="sheet")openSheet(k);
  else if(a==="import")openImport();
  else if(a==="export")exportJson();
  else if(a==="del")delEntry(b.dataset.id);
  else if(a==="lang"){lang=lang==="ar"?"en":"ar";try{localStorage.setItem("dl_lang",lang)}catch(e){}render(true)}
  else if(a==="demo"){S.demo=true;S.demoDays=makeDemo();render(true)}
  else if(a==="undemo"){S.demo=false;S.demoDays=null;render(true)}
  else if(a==="range"){S.range=Number(k);render(true)}
  else if(a==="cat"){expCat=k;document.querySelectorAll('[data-act="cat"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}
  else if(a==="debtk"){debtKind=k;document.querySelectorAll('[data-act="debtk"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)));
    const inp=document.getElementById("sh_amt");if(inp)inp.value=debtLeftToday(k)||""}
  else if(a==="pot"){savePot=k;document.querySelectorAll('[data-act="pot"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)));
    const p=potPlan(k),inp=document.getElementById("sh_amt");if(inp)inp.value=p.perDay>0?Math.max(0,p.perDay-p.todaySave):"";
    const nt=document.getElementById("potNote");if(nt)nt.textContent=t("potNote_"+k)}
  else if(a==="settlek"){settleKind=k;document.querySelectorAll('[data-act="settlek"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}
  else if(a==="ckpay"){ckPay=k;document.querySelectorAll('[data-act="ckpay"]').forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)));runCheck()}
  else if(a==="saveset")saveSettings();
  else if(a==="uberConnect")connectUber();
  else if(a==="uberSync")syncUber();
  else if(a==="signout"){sb.auth.signOut()}
});
document.addEventListener("submit",ev=>{
  ev.preventDefault();
  if(ev.target.id==="sh_form")submitSheet();
  else if(ev.target.id==="loginForm")doAuth("in");
});
document.addEventListener("input",ev=>{if(ev.target.id&&ev.target.id.indexOf("ck_")===0)runCheck()});
document.addEventListener("change",ev=>{
  const el=ev.target;
  if(el.id==="imp_file"&&el.files&&el.files[0]){
    const fr=new FileReader();
    fr.onload=()=>{const p=parseCSV(String(fr.result||""));IMP={headers:p.headers,rows:p.rows,map:guessMap(p.headers),
      distUnit:p.headers.some(h=>/mile/i.test(h))?"mi":"km",durUnit:p.headers.some(h=>/sec/i.test(h))?"sec":"min",defPay:"card"};renderImport()};
    fr.readAsText(el.files[0]);
  }else if(el.dataset&&el.dataset.imp&&IMP){IMP.map[el.dataset.imp]=Number(el.value);renderImport()}
  else if(el.dataset&&el.dataset.impu&&IMP){IMP[el.dataset.impu]=el.value;renderImport()}
});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&sheetKind)closeSheet()});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&S.user){flush().then(fetchAll)}});

/* ================= auth & start ================= */
async function doAuth(mode){
  const email=val("li_email").trim(),pw=val("li_pw");
  if(!email||pw.length<6){S.authMsg=t("password");render(true);return}
  S.authMsg="";
  const res=await sb.auth.signInWithPassword({email:email,password:pw});
  if(res.error){S.authMsg=res.error.message;render(true)}
}
async function startUser(user){
  if(CFG.ownerEmail&&String(user.email||"").toLowerCase()!==String(CFG.ownerEmail).toLowerCase()){
    S.authMsg=t("notOwner");await sb.auth.signOut();S.user=null;S.screen="login";render(true);return}
  S.user=user;S.screen="app";loadCache();render(true);
  await flush();await fetchAll();
  const q=new URLSearchParams(location.search);
  if(q.get("uber")){
    const ok=q.get("uber")==="connected";history.replaceState(null,"",location.pathname);
    if(ok){S.tab="settings";await syncUber()}else toast(t("uberErr",{e:q.get("reason")||"?"}));
  }
}
async function boot(){
  if(!CLOUD){S.screen="app";loadCache();render(true);return}
  sb.auth.onAuthStateChange((event,session)=>{
    if(event==="SIGNED_OUT"){S.user=null;S.screen="login";render(true)}
    else if(event==="SIGNED_IN"&&session&&(!S.user||S.user.id!==session.user.id))startUser(session.user);
  });
  const {data}=await sb.auth.getSession();
  if(data&&data.session)startUser(data.session.user);else{S.screen="login";render(true)}
}
boot();
})();
