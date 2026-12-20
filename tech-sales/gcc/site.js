const ar=location.search.includes('ar=1'),L=(e,a)=>ar?a:e,Q=s=>document.querySelector(s);
document.documentElement.lang=L('en','ar');document.documentElement.dir=L('ltr','rtl')
const nameID=L('Ihab Diab','إيهاب دياب'),contact=L('Get in touch','تواصل معي'),work=L('Projects','المشاريع'),exp=L('Experience','الخبرة'),cvLabel=L('Download CV','تحميل السيرة'),ask=L('Ask Ihab','اسأل إيهاب')
const jobs=[
['2024 – '+L('Present','الآن'),'Flashframe Management LLC',L('I monitor two digital platforms, compare recurring issues with past incidents and verify fixes.','أراقب أداء منصتين رقميتين وأقارن المشكلات المتكررة بالحوادث السابقة وأتحقق من نجاح الحلول.')],
['2022 – 2023','Necessary Behavior',L('I investigated website usability problems and coordinated updates with internal teams.','بحثت في مشكلات استخدام الموقع ونسّقت التحديثات مع الفرق الداخلية.')],
['2018 – 2021','LIFCO · Dubai',L('I verified order requirements for about 100 customer visits a month and worked with dispatch on delivery and billing issues.','تحققت من متطلبات الطلبات لنحو 100 زيارة عملاء شهرياً ونسّقت مع فرق التوزيع لمعالجة مشكلات التسليم والفواتير.')]]
Q('#page').innerHTML=`<header id=top><a class=logo href="#top"><i></i>${nameID}</a><nav><a href="#work">${work}</a><a href="#about">${exp}</a><a href="#contact">${contact}</a></nav><div class=actions><a href="?ar=${ar?0:1}">${L('العربية','English')}</a><button id=theme aria-label="${L('Switch theme','تغيير المظهر')}">☼</button><button class=btn onclick="openTool(0)">${ask}</button></div></header>
<main><section class=hero><div class=art aria-hidden=true></div><div class=tag>${L('Dubai, UAE · Arabic & English','دبي، الإمارات · العربية والإنجليزية')}</div><h1>${nameID}<span>.</span></h1><div class=role>${L('SaaS, AI & Technical Sales','البرمجيات والذكاء الاصطناعي والمبيعات التقنية')}</div>
<p class=intro>${L('I turn customer questions into software demos and business cases. Explore how I’d qualify a lead, explain an AI workflow and test whether a subscription is worth its price.','أحوّل أسئلة العملاء إلى عروض عملية ودراسات جدوى. جرّب كيف أقيّم فرص البيع وأشرح دور الذكاء الاصطناعي وأحسب جدوى الاشتراك.')}</p>
<div class=actions><a href="#work" class="btn primary">${L('Explore projects','تصفّح المشاريع')}</a><a class=btn href="Ihab-Diab-CV.pdf" download>${cvLabel}</a></div><button style="border:0;padding:20px 0" onclick="openTool(6)">▷ &nbsp; ${L('Watch my introduction · 1 min','شاهد نبذة عني بالإنجليزية · دقيقة')}</button></section>
<section id=work><h2>${L('Selected projects','مشاريع مختارة')}</h2><div class=grid></div></section><section id=about class=split><div><h2>${exp}</h2><p>${L('My path into technical sales began with customer orders in Dubai and continued through web operations in the US.','بدأت مسيرتي نحو المبيعات التقنية مع طلبات العملاء في دبي ثم انتقلت إلى إدارة عمليات المواقع في الولايات المتحدة.')}</p></div><div>${jobs.map(([d,n,p])=>`<div class=job><small dir=ltr>${d}</small><h3>${n}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class=split><h2>${L('Education & skills','التعليم والمهارات')}</h2><div><h3>${L('Management Information Systems','نظم المعلومات الإدارية')}</h3><p>${L('Bachelor’s degree · Lebanese International University','بكالوريوس · الجامعة اللبنانية الدولية')}</p><br><p>Certified ScrumMaster · Scrum Alliance<br>Full-Stack Software Engineering · TrueCoders<br>Network Operations · SOTT Academy<br>Excel, SQL & Power BI · TCM One</p></div></section></main>
<footer id=contact><div><small>${L('Open to roles across the GCC','متاح للعمل في دول الخليج')}</small><h2>${contact}</h2></div><div dir=ltr><a href="mailto:ihababoudiab@gmail.com">ihababoudiab@gmail.com</a><br><a href="tel:+971556060185">+971 55 606 0185</a></div><a class=btn href="https://wa.me/971556060185">WhatsApp</a><a href="#top">${L('Back to top','أعلى الصفحة')}</a></footer>`
Q('#theme').onclick=()=>{Q('#theme').textContent=document.body.classList.toggle('light')?'☾':'☼'}
Q('.close').textContent=L('Close','إغلاق');Q('dialog').onclose=()=>Q('#body').replaceChildren()
const cards=[
['AI · '+L('Local assistant','مساعد محلي'),ask,L('Ask about my experience, skills or approach to a sales conversation in Arabic or English.','اسأل عن خبرتي أو مهاراتي أو أسلوبي في المبيعات بالعربية أو الإنجليزية.'),L('Start a conversation','ابدأ المحادثة'),'#c9b1ff','#5636a2'],
['SaaS · '+L('Product demo','عرض المنتج'),'FlowPilot AI',L('Take a Dubai property inquiry from first contact to a follow-up plan in a fictional SaaS product.','حوّل استفساراً عقارياً في دبي إلى خطة متابعة عبر نموذج منتج افتراضي.'),L('Try the demo','جرّب المنتج'),'#7df3ef','#145b61'],
['CRM · '+L('Dashboard','لوحة التحكم'),L('Sales intelligence','تحليل المبيعات'),L('Move deals through a sample pipeline and see how each change affects the forecast.','غيّر مراحل الصفقات التجريبية وراقب أثرها على الإيرادات المتوقعة.'),L('Open pipeline','استعرض الصفقات'),'#95c8ff','#214a90'],
[L('Automation · Prototype','الأتمتة · نموذج'),L('Lead qualification','تقييم العملاء المحتملين'),L('Adjust budget, urgency and buying authority to see which leads get a call first.','حدّد الميزانية والاستعجال وصلاحية الشراء لمعرفة أولوية الاتصال.'),L('Score a lead','قيّم الفرصة'),'#feb391','#843653'],
[L('Pre-sales · Scenarios','ما قبل البيع · سيناريوهات'),L('Customer case studies','دراسات حالات العملاء'),L('See what I’d ask a buyer, what I’d demonstrate and how I’d measure a pilot.','تعرّف إلى أسئلتي للمشتري والعرض المقترح وطريقة تقييم التجربة.'),L('Read the cases','اقرأ الحالات'),'#acb9ff','#474091'],
[L('Finance · Calculator','الجدوى · حاسبة'),L('Software ROI','عائد الاستثمار'),L('Compare the cost of a subscription with the value of hours a team could save.','قارن تكلفة الاشتراك بقيمة الوقت الذي قد يوفره الفريق.'),L('Calculate ROI','احسب العائد'),'#94f3be','#166049'],
['Ihab Diab',L('A minute about me','نبذة عني')]]
const graphics=[
Array.from({length:37},(_,i)=>`<path d="M${24+i*7} ${80-Math.abs(Math.sin(i*.41)*Math.sin(i*.087))*58}V${80+Math.abs(Math.sin(i*.41)*Math.sin(i*.087))*58}"/>`).join(''),
'<g transform="translate(150 80) rotate(-20)">'+[0,60,120].map(x=>'<ellipse rx="95" ry="34" transform="rotate('+x+')"/>').join('')+'<circle r="9" fill="currentColor"/></g>',
[31,60,47,84,76,112,89,132].map((v,i)=>'<rect stroke="none" x="'+(22+i*34)+'" y="'+(144-v)+'" width="19" height="'+v+'" rx="5" fill="currentColor" opacity="'+(.25+i*.1)+'"/>').join(''),
'<path d="M42 38H80Q98 38 98 62V97Q98 120 118 120H175Q194 120 194 98V63Q194 38 214 38H255"/><circle cx="32" cy="38" r="10"/><circle cx="265" cy="38" r="10"/><circle cx="147" cy="120" r="8" fill="currentColor"/>',
[0,1,2].map(i=>'<path d="M58 '+(48+i*26)+'l92 -38 92 38 -92 38z" fill="#262454"/>').join(''),
'<path d="M22 130C77 125 75 68 122 90S192 116 261 26"/><circle cx="261" cy="26" r="13"/><path opacity=".4" d="M22 130H266M22 86H266M22 43H266"/>']
cards.slice(0,6).forEach(([k,n,p,a,c,g],i)=>{let el=document.createElement('article');el.style.cssText='--ink:'+c+';--glow:'+g;el.innerHTML=`<div class=pic><svg aria-hidden=true viewBox="0 0 300 160" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">${graphics[i]}</svg></div><div class=info><small>${k}</small><h3>${n}</h3><p>${p}</p><button>${a}</button></div>`;el.onclick=()=>openTool(i);Q('.grid').append(el)})
const panel=Q('#body'),btn=(n,s=cards[n][1])=>`<button onclick="openTool(${n})">${s}</button>`,cash=n=>new Intl.NumberFormat('en-AE',{style:'currency',currency:'AED',maximumFractionDigits:2}).format(n),pitch='<a href="FlowPilot.pdf" download>'+L('Download sales presentation (English)','تحميل عرض المبيعات بالإنجليزية')+'</a>'
function openTool(i){
 Q('#kind').textContent=cards[i][0];Q('#title').textContent=cards[i][1];panel.oninput=null;panel.innerHTML=''
 ;[chat,product,crm,qualify,cases,roi,()=>panel.innerHTML='<video controls playsinline src="intro.mp4"></video>'][i]()
 if(!Q('dialog').open)Q('dialog').showModal();Q('dialog').scrollTop=0
}
const knowledge=[
['experience background work dubai lifco customer accounts career job خبرتك الخبرة دبي عملت خبرة','Dubai experience','الخبرة في دبي',jobs[2][2]],
['skills technical tools training software education degree certifications network qualifications skills مهارات أدوات مهاراتك تعليم شهادات','Technical skills','المهارات التقنية',L('I studied Management Information Systems and trained in full-stack development, networking, Excel, SQL and Power BI. At Flashframe I investigate recurring platform issues.','درست نظم المعلومات الإدارية وتدربت على تطوير البرمجيات والشبكات وExcel وSQL وPower BI. أبحث في مشكلات المنصات المتكررة في Flashframe.')],
['pitch sell sales demo objections approach customer product selling saas البيع تبيع المبيعات عرض منتج','How would you sell SaaS?','كيف تبيع البرمجيات؟',L('I’d ask where follow-ups get lost and what that costs. Then I’d demonstrate one inquiry moving to an assigned rep and agree on a pilot metric, such as time to first response.','أسأل أين تتعثر المتابعة وكم تكلف. ثم أعرض كيف يُسند استفسار إلى مندوب وأتفق على مقياس للتجربة مثل زمن الرد الأول.')],
['hire why ihab about yourself fit strengths who introduce لماذا أنت توظيفك نفسك عنك','Why hire Ihab?','لماذا نوظفك؟',L('I bring Arabic and English communication, experience checking orders in Dubai and a habit of testing technical fixes. I’m looking to apply that combination in SaaS sales.','أجمع بين التواصل بالعربية والإنجليزية وخبرة مراجعة الطلبات في دبي والتحقق من الحلول التقنية. أسعى لتوظيف هذه الخبرة في مبيعات البرمجيات.')],
['projects ai artificial intelligence automation flowpilot project portfolio ذكاء مشاريع الذكاء مشاريعك','AI projects','مشاريع الذكاء الاصطناعي',L('This assistant matches questions to a small set of answers. FlowPilot shows how a sales team could prioritize inquiries with transparent rules and human review.','يطابق هذا المساعد الأسئلة بإجابات محددة. يوضح FlowPilot ترتيب أولوية الاستفسارات وفق قواعد واضحة ومراجعة بشرية.')],
['contact reach email phone location available languages arabic english based availability تواصل لغات موقع أين','Contact & languages','التواصل واللغات',L('Dubai, UAE · Native Arabic and fluent English. Open to GCC roles.','دبي، الإمارات · العربية لغتي الأم وأتحدث الإنجليزية بطلاقة. متاح للعمل في الخليج.')+' ihababoudiab@gmail.com']]
// Nearest-centroid intent classifier with word and character features.
function features(s){
 const tokens=s.toLowerCase().normalize('NFKC').replace(/[أإآ]/g,'ا').match(/[\p{L}]+/gu)||[]
 const out=new Map()
 for(const t of tokens){
 if(['how','would','you','the','to','in','and','i','do','are','your','كيف','في','what','is','my','a','an','can','me','about','does','من','هل','ما'].includes(t))continue
 out.set(t,3)
 for(let i=0;i<t.length-2;i++)out.set('#'+t.slice(i,i+3),1)
 }
 let norm=Math.hypot(...out.values())||1
 return new Map([...out].map(([k,v])=>[k,v/norm]))
}
const intents=knowledge.map(([words,en,arabic,a])=>({center:features(words+' '+en+' '+arabic),a}))
function answer(s){
 const q=features(s)
 let best=.125,hit
 for(let {center,a} of intents){
 const score=Array.from(q).reduce((v,[k,w])=>v+w*(center.get(k)||0),0)
 if(score>best){hit=a;best=score}
 }
 return hit||L('I don’t have a verified answer. Try a topic below or contact Ihab directly.','ليست لدي إجابة مؤكدة. اختر موضوعاً أو تواصل مع إيهاب مباشرة.')
}
function chat(){
 panel.innerHTML=`<p>${L('Local text classifier with prepared answers. No generative model or external requests.','تصنيف محلي للأسئلة مع إجابات معدّة مسبقاً دون نموذج توليدي أو إرسال بيانات.')}</p><form><label>${L('Your question','سؤالك')}<input dir=auto required maxlength=240></label><button class=primary>${ask}</button></form><output aria-live=polite>${L('Choose a topic or type a question.','اختر موضوعاً أو اكتب سؤالك.')}</output><div class=actions>${knowledge.map(k=>'<button>'+k[ar?2:1]+'</button>').join('')}</div>`
 Q('form').onsubmit=e=>{e.preventDefault();Q('output').textContent=answer(Q('input').value)}
 panel.querySelectorAll('.actions button').forEach((b,i)=>b.onclick=()=>{Q('input').value=b.textContent;Q('output').textContent=knowledge[i][3]})
}
const stages=L(['New','Qualified','Proposal','Won','Lost'],['جديد','مؤهل','عرض','فوز','خسارة']),options=(arr,j=0)=>arr.map((a,i)=>`<option value="${i}" ${i===j?'selected':''}>${a}</option>`).join('')
let deals=[['Marina',18000,1],['Cedar',30000,2],['Oasis',12000,0],['Palm',24000,3]]
function product(){
 panel.innerHTML=`<p>${L('Fictional sales workspace for property agencies. A new message arrives before the morning shift.','منصة مبيعات افتراضية للوكالات العقارية. تصل رسالة قبل بداية الدوام.')}</p><output>${L('“We have 12 brokers and need shared lead routing this month. I approve software purchases. Can we book a demo?”','«لدينا 12 وسيطاً ونحتاج لتوزيع العملاء هذا الشهر. أملك صلاحية اعتماد الشراء. هل يمكن حجز عرض؟»')}</output><p>${L('Starter · AED 60 per user/month for shared inboxes. Pro · AED 100 adds routing and reporting.','الأساسية · 60 درهماً للمستخدم شهرياً لصندوق مشترك. الاحترافية · 100 درهم مع التوزيع والتقارير.')}</p><output>${L('Recommended plan · Pro for routing. 12 seats cost AED 1,200 per month. Confirm budget before proposing a contract.','الخطة المقترحة · الاحترافية للتوزيع. تكلفة 12 مستخدماً 1,200 درهم شهرياً. تأكد من الميزانية قبل تقديم العقد.')}</output><div class=actions>${btn(3,L('Qualify this inquiry','تقييم الاستفسار'))}${btn(5)}</div>${pitch}`
}
function crm(){
 panel.innerHTML=`<p>${L('Sample annual contracts · Changes last until you reload.','عقود سنوية افتراضية · تستمر التغييرات حتى إعادة التحميل.')}</p><output></output><div id=bars></div>${deals.map(([n,v,j])=>`<label class=row>${n} · ${cash(v)}<select>${options(stages,j)}</select></label>`).join('')}<p>${L('Forecast weights for open deals are 10% new, 40% qualified and 70% proposed. Won revenue is shown separately.','توقع الصفقات المفتوحة يحتسب 10٪ للجديدة و40٪ للمؤهلة و70٪ للعروض. الإيراد المحقق منفصل.')}</p><details><summary>${L('Sales analysis · Training','تحليل المبيعات · تدريب')}</summary>${L('20 sample orders totaled $16,072. The average order was $803.60. North contributed 43.56%. I’d check order count and average value by region before shifting coverage.','بلغ إجمالي 20 طلباً تجريبياً 16,072 دولاراً بمتوسط 803.60 دولار. حصة الشمال 43.56٪. أقارن العدد والمتوسط حسب المنطقة قبل تغيير التغطية.')}</details>${btn(3)}`
 const update=()=>{Q('#bars').innerHTML=stages.map((n,i)=>{let v=deals.filter(x=>x[2]===i).length;return '<div>'+n+' · '+v+'<meter min="0" max="'+deals.length+'" value="'+v+'"></meter></div>'}).join('');let sum=j=>deals.reduce((a,[,v,k])=>a+v*j[k],0);Q('output').textContent=L('Weighted open pipeline · ','القيمة المرجحة · ')+cash(sum([.1,.4,.7,0,0]))+'\n'+L('Won · ','المحقق · ')+cash(sum([0,0,0,1,0]))}
 panel.querySelectorAll('select').forEach((el,i)=>el.onchange=()=>{deals[i][2]=+el.value;update()});update()
}
function qualify(){
 let labels=L(['Budget confirmed · 30','Decision maker · 25','Buying this month · 25','Needs routing · 20'],['تأكيد الميزانية · 30','صاحب قرار · 25','الشراء هذا الشهر · 25','الحاجة للتوزيع · 20'])
 panel.innerHTML=`<p>${L('FlowPilot · 12 Pro seats. Change the example answers to test the routing rules.','FlowPilot · 12 اشتراكاً احترافياً. غيّر الإجابات لاختبار قواعد التوزيع.')}</p><div class=pair>${labels.map((n,i)=>`<label>${n}<select>${options(L(['Unknown / No','Yes'],['غير معروف / لا','نعم']),i?1:0)}</select></label>`).join('')}</div><output></output><p>${L('70+ routes to sales, 40–69 to discovery, under 40 to nurture. No messages are sent.','70 فأكثر للمبيعات، 40–69 للاستكشاف، وأقل من 40 للمتابعة اللاحقة. لا تُرسل رسائل.')}</p><div class=actions><button class=primary id=add>${L('Save to demo CRM','حفظ في النظام التجريبي')}</button>${btn(1)}</div>`
 let score;function update(){score=Array.from(panel.querySelectorAll('select')).reduce((s,x,i)=>s+[30,25,25,20][i]*Number(x.value),0)
 Q('output').textContent=score+'/100 · '+(score>=70?L('Sales · Call today to confirm budget and schedule a routing demo.','المبيعات · اتصل اليوم لتأكيد الميزانية وجدولة عرض التوزيع.'):score>=40?L('Discovery · Ask who approves the purchase and when they need it.','الاستكشاف · اسأل عن صاحب القرار والموعد المطلوب.'):L('Nurture · Offer a product guide and ask when to reconnect.','متابعة لاحقة · اقترح دليل المنتج واسأل عن الوقت المناسب للتواصل.'))}
 panel.oninput=update;update();Q('#add').onclick=()=>{let row=['FlowPilot · '+score+'/100 · '+(score>=70?L('Sales','المبيعات'):score>=40?L('Discovery','استكشاف'):L('Nurture','متابعة')),14400,score>=70?1:0];deals[4]=row;openTool(2)}
}
function cases(){
 let rows=L([
 ['Dubai real estate','How many leads wait until the next shift?','Route new inquiries to an available broker, with a fallback queue for unclaimed leads.','Compare median first response time before and after a two-week pilot. Track missed leads too.'],
 ['E-commerce','Which order questions consume the most support time?','Show a proposed reply using verified order status. An agent approves every refund or change.','Compare handling time and repeat contacts for the same issue over two weeks.'],
 ['IT services','How does the team verify recovery after an outage?','Show a recovery checklist per service. In my public Cloudflare incident review I calculated 338 minutes of customer impact.','Test with a simulated outage and count services incorrectly marked as restored.']
 ],[['عقارات دبي','كم استفساراً ينتظر حتى الدوام التالي؟','حوّل الاستفسار لوسيط متاح مع قائمة احتياطية للطلبات دون مسؤول.','قارن وسيط زمن الرد الأول والطلبات الفائتة قبل تجربة أسبوعين وبعدها.'],['التجارة الإلكترونية','أي أسئلة الطلبات تستهلك وقت الدعم؟','اعرض مسودة رد مبنية على حالة الطلب الموثقة واطلب موافقة موظف على أي استرداد أو تعديل.','قارن وقت المعالجة وتكرار التواصل لنفس المشكلة خلال أسبوعين.'],['خدمات التقنية','كيف يتحقق الفريق من عودة الخدمات؟','اعرض قائمة تحقق لكل خدمة. في تحليلي لبيانات عطل Cloudflare حسبت 338 دقيقة من التأثير على العملاء.','حاكِ عطلاً واحسب الخدمات المصنفة خطأً كخدمات مستعادة.']])
 panel.innerHTML='<p>'+L('Illustrative buyer conversations and proposed pilots.','محادثات افتراضية وتجارب مقترحة.')+'</p>'+rows.map(([n,q,d,m],i)=>`<details ${i?'':'open'}><summary>${n}</summary><p><b>${q}</b></p><p>${d}</p><p>${m}</p></details>`).join('')+pitch+'<div class=actions>'+btn(5)+'</div><details><summary>'+L('Try support triage · Simulation','تجربة تصنيف رسائل الدعم')+'</summary><label>'+L('Sample message','رسالة تجريبية')+'<select id=ticket>'+options(L(['Charged twice','Demo for 25 seats','Team locked out'],['خصم مكرر','عرض لـ25 مستخدماً','تعذر دخول الفريق']))+'</select></label><output id=route></output></details>'
 Q('#ticket').onchange=()=>Q('#route').textContent=L(['Billing · Request the invoice reference. Have a person verify duplicate payment before authorizing any refund.','Sales · Confirm which workflow the buyer needs to see and agree on a demo time.','Urgent support · Escalate to the incident team. Request the error message without passwords.'],['الفوترة · اطلب رقم الفاتورة وتحقق من تكرار الدفع قبل أي استرداد.','المبيعات · حدد احتياجات المشتري واتفق على موعد العرض.','الدعم العاجل · صعّد المشكلة لفريق الحوادث واطلب رسالة الخطأ دون كلمات مرور.'])[+Q('#ticket').value||0]
 Q('#ticket').onchange()
}
function roi(){
 panel.innerHTML='<p>'+L('Monthly assumptions · AED','الافتراضات الشهرية بالدرهم')+'</p><div class=pair>'+L(['Users','Hours saved per user','Hourly cost','Subscription per user'],['عدد المستخدمين','الساعات الموفرة لكل مستخدم','تكلفة الساعة','الاشتراك لكل مستخدم']).map((n,i)=>`<label>${n}<input type=number required min="${i===0||i===3?1:0}" max=1000000 step="${i?'any':1}" value="${[12,4,80,100][i]}"></label>`).join('')+'</div><output></output><p>'+L('ROI = (time value − fees) ÷ fees. Assumes saved time becomes productive work. Excludes onboarding and training.','العائد = (قيمة الوقت − الرسوم) ÷ الرسوم. يفترض استثمار الوقت الموفر ويستبعد تكاليف الإعداد والتدريب.')+'</p><div class=actions>'+btn(1)+'</div>'
 let xs=Array.from(panel.querySelectorAll('input'));panel.oninput=()=>{let [n,h,c,s]=xs.map(x=>x.valueAsNumber);Q('output').textContent=xs.every(x=>x.validity.valid)?L('Time value · ','قيمة الوقت · ')+cash(n*h*c)+'\n'+L('Subscription · ','الاشتراك · ')+cash(n*s)+'\n'+L('Net value · ','القيمة الصافية · ')+cash(n*(h*c-s))+'\nROI · '+((h*c-s)*100/s).toFixed(1)+'%':L('Check values. Users and subscription must be positive.','تحقق من القيم. يجب أن يكون العدد والاشتراك موجبين.')};panel.oninput()
}
