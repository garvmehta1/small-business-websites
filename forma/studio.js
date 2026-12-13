const homes = [
  {
    name:'The Courtyard House', place:'Jayanagar', area:1850,
    image:'1600210492486-724fe5c67fb0', alt:'Open living area with neutral seating',
    story:'The brief was a living room that works for two on weekdays and twelve on Sundays. Movable seats and low tables keep a clear path through the centre.'
  },
  {
    name:'Linen House', place:'Indiranagar', area:1300,
    image:'1600607687920-4e2a09cf159d', alt:'Contemporary interior in soft neutral tones',
    story:'A limited palette carries from one room to the next. Soft fabrics temper the harder finishes and leave space for a growing collection of ceramics.'
  },
  {
    name:'The Sunday Flat', place:'Whitefield', area:950,
    image:'1600566753086-00f18fb6b3ea', alt:'Bright, contemporary open-plan interior',
    story:'The owners spend their weekends cooking for friends. An open plan keeps the cook in the conversation, with storage grouped along the edges of the room.'
  }
];
let current = 0;
function selectHome(index) {
  current = (index + homes.length) % homes.length;
  const home = homes[current];
  $('#room').src = 'https://images.unsplash.com/photo-'+home.image+'?auto=format&fit=crop&w=1900&q=85';
  $('#room').alt = home.alt;
  $('#place').textContent = home.place+' · '+home.area.toLocaleString('en-IN')+' sq ft';
  $('#project').textContent = home.name;
  $('#position').textContent = '0'+(current+1)+' / 03';
}
$('#prev').onclick = () => selectHome(current-1);
$('#next').onclick = () => selectHome(current+1);
$('#details').onclick = () => {
  const home = homes[current];
  showPanel(home.name, '<img alt=""><div class="tag"></div><p></p><button class="cta">Estimate this floor area ↘</button>');
  panel.querySelector('img').src = $('#room').src;
  panel.querySelector('.tag').textContent = $('#place').textContent;
  panel.querySelector('p').textContent = home.story;
  panel.querySelector('.cta').onclick = () => {
    $('#area').value = home.area;
    updateBudget();
    panel.close();
    location.hash = 'estimate';
  };
};
selectHome(0);

// Fictional per-square-foot rates. Apply the selected finish and allow 15% either way.
function updateBudget() {
  const rate = [700,1500,1900][$('#scope').value];
  const finish = [1,1.35,1.8][$('#finish').value];
  const area = Number($('#area').value);
  const subtotal = area*rate*finish;
  $('#size').value = area.toLocaleString('en-IN')+' sq ft';
  $('#budget').value = rupees(subtotal*.85)+' – '+rupees(subtotal*1.15);
}
$('form').oninput = updateBudget;
$('form').onsubmit = event => {
  event.preventDefault();
  preview('Project brief',[
    'I’d like to discuss a residential project in Bengaluru.','',
    'Area: '+$('#size').value,
    'Scope: '+$('#scope').selectedOptions[0].text,
    'Finish: '+$('#finish').selectedOptions[0].text,
    'Illustrative range: '+$('#budget').value,'',
    'Could we discuss the scope and a timeline?'
  ].join('\n'), () => panel.close());
};
updateBudget();
