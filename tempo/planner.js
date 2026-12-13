const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const classes = [
  ['Strength lab','50 min','All levels','Rhea'],
  ['Engine room','45 min','Intermediate','Dev'],
  ['Mobility flow','40 min','All levels','Isha'],
  ['Barbell basics','50 min','Beginner','Dev'],
  ['Power circuit','45 min','All levels','Rhea'],
  ['Core control','40 min','All levels','Isha']
];
const timetable = [[0,2,1],[3,5,4],[1,0,2],[2,4,3],[0,1,5],[4,3],[2,5]];
const schedule = timetable.flatMap((list,day) => list.map((program,slot) => {
  const [name,length,level,coach] = classes[program];
  const start = (day < 5 ? ['6:30 AM','8:00 AM','6:00 PM'] : ['8:00 AM','9:30 AM'])[slot];
  return {day,name,length,level,coach,start,id: day+'-'+slot};
}));
const saved = read('tempo-week',[]);
const week = new Set(schedule.filter(s=>Array.isArray(saved) && saved.includes(s.id)).map(s=>s.id));
let day = (new Date().getDay()+6)%7;

function display() {
  $('#count').textContent = week.size;
  $('#days').innerHTML = days.map((d,i) =>
    `<button aria-pressed="${day===i}" data-day="${i}">${d}</button>`).join('');
  $('#sessions').innerHTML = schedule.filter(s=>s.day===day).map(s => `
    <div class="session">
      <div><b>${s.start}</b><small>${s.length}</small></div>
      <h3>${s.name}</h3><div>${s.level}<small>Coach ${s.coach}</small></div>
      <button class="save" data-id="${s.id}" aria-label="Save ${s.name}" aria-pressed="${week.has(s.id)}">${week.has(s.id)?'Saved ✓':'+ Save'}</button>
    </div>`).join('');
}
function toggle(id) {
  if (week.has(id)) week.delete(id);
  else week.add(id);
  save('tempo-week',[...week]);
  display();
}
$('#days').onclick = event => {
  if (!event.target.matches('button')) return;
  day = Number(event.target.dataset.day);
  display();
  $('#days [aria-pressed=true]').focus();
};
$('#sessions').onclick = event => {
  const id = event.target.dataset.id;
  if (!id) return;
  toggle(id);
  $('#sessions [data-id="'+id+'"]').focus();
};
function openWeek() {
  const list = schedule.filter(s=>week.has(s.id));
  const title = s => days[s.day]+' · '+s.start+' · '+s.name;
  showPanel('My week', (list.length ? list.map(s=>
    `<div class="row"><div>${title(s)}<small>${s.length} with ${s.coach}</small></div><button class="remove" data-id="${s.id}">Remove</button></div>`).join('') +
    '<p>Saved on this device only. No spots reserved.</p><button class="cta" id="export">Preview schedule →</button>' :
    '<p>Save a class to start planning your week.</p>') + '<button class="back">Browse classes</button>');
  $('.back').onclick = () => {panel.close();location.hash='classes';};
  panel.querySelectorAll('.remove').forEach(button => button.onclick = () => {
    toggle(button.dataset.id);
    openWeek();
  });
  if (list.length) $('#export').onclick = () => preview('My schedule',list.map(title).join('\n'),openWeek);
}
$('#myweek').onclick = openWeek;

const plans = [['Base',1599,'4 classes'],['Pace',2599,'8 classes'],['Unlimited',3999,'Unlimited classes']];
let quarterly = false;
function prices() {
  $('#plans').innerHTML = plans.map(([name,rate,access],i)=>{
    const total = quarterly ? Math.round(rate*3*0.9) : rate;
    return `<article><h3>${name}</h3><div class="price">${rupees(total)}</div>
      <p>per ${quarterly?'quarter · save 10%':'month'}</p><p>${access} per month</p>
      <button class="cta" data-plan="${i}">Explore ${name} ↗</button></article>`;
  }).join('');
}
$('#billing').onclick = event => {
  if (!event.target.matches('button')) return;
  quarterly = event.target.textContent === 'Quarterly';
  $('#billing [aria-pressed=true]').setAttribute('aria-pressed','false');
  event.target.setAttribute('aria-pressed','true');
  prices();
};
$('#plans').onclick = event => {
  if (!event.target.matches('button')) return;
  const [name,rate,access] = plans[event.target.dataset.plan];
  const fee = quarterly ? rupees(rate*2.7)+' per quarter' : rupees(rate)+' per month';
  showPanel(name, '<p>'+access+' per month for '+fee+'. Includes coaching, equipment and locker access.</p><p>Demo plan only. No payments or signups.</p><button class="cta">Find a class ↘</button>');
  panel.querySelector('.cta').onclick = () => {panel.close();location.hash='classes';};
};
display();
prices();
