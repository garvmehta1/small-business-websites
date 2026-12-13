const menu = [
  ['Flat white', 180, 'Coffee', '1495474472287-4d71bcdd2085'],
  ['Butter croissant', 150, 'Bakery', '1555507036-ab1f4038808a'],
  ['Iced latte', 210, 'Coffee', '1461023058943-07fcbe16d735'],
  ['Country sourdough', 290, 'Bakery', '1509440159596-0249088772ff'],
  ['Cappuccino', 190, 'Coffee', '1509042239860-f550ce710b93'],
  ['Chocolate cookie', 110, 'Bakery', '1499636136210-6f4ee915583e']
];
const stored = read('bloom-basket', []);
const basket = menu.map((_,i) => Number.isInteger(stored[i]) && stored[i] > 0 ? Math.min(99,stored[i]) : 0);
let filter = 'All';
let pickup = 0;

function render() {
  $('#items').innerHTML = menu.map(([name,price,category,photo], i) => {
    if (filter !== 'All' && filter !== category) return '';
    return `<article><img loading="lazy" alt="${name}" src="https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=750&q=80">
      <div class="row"><div><h3>${name}</h3>${rupees(price)}</div>
      <button class="add" aria-label="Add ${name}" data-add="${i}">+</button></div></article>`;
  }).join('');
  $('#count').textContent = basket.reduce((sum,n) => sum+n,0);
}
document.querySelectorAll('.filters button').forEach(button => {
  button.onclick = () => {
    $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    filter = button.textContent;
    render();
  };
});

function change(index, delta) {
  basket[index] = Math.max(0,Math.min(99,basket[index]+delta));
  save('bloom-basket',basket);
  $('#count').textContent = basket.reduce((sum,n) => sum+n,0);
  openBasket();
}
$('#items').onclick = event => {
  const add = event.target.closest('[data-add]');
  if (add) change(Number(add.dataset.add),1);
};

function openBasket() {
  const lines = menu.map(([name, price],i) => ({name, i, qty:basket[i], amount:price*basket[i]})).filter(item=>item.qty);
  const total = rupees(lines.reduce((sum,line) => sum+line.amount,0));
  const windows = ['Morning · 8–11 am', 'Midday · 11 am–3 pm', 'Afternoon · 3–6 pm'];
  const rows = lines.map(({name, i, qty, amount}) => `
    <div class="line row"><div><b>${name}</b><br>${rupees(amount)}</div>
    <div class="step"><button data-index="${i}" data-delta="-1" aria-label="Remove one ${name}">−</button>
    ${qty}<button data-index="${i}" data-delta="1" aria-label="Add one ${name}" ${qty===99?'disabled':''}>+</button></div></div>`).join('');
  showPanel('Your basket', (lines.length ? rows + `
    <label>Pickup on the next open day<select id="pickup">${windows.map(label=>'<option>'+label+'</option>').join('')}</select></label>
    <div class="row"><b>Total</b><b>${total}</b></div><button class="cta" id="draft">Preview pickup request →</button>
    <p>Demo only. No order or payment will be processed.</p>` : '<p>Your basket is empty. Pick something from the menu.</p>') +
    '<button class="back">Back to menu</button>');
  $('.back').onclick = () => {panel.close(); location.hash = 'menu';};
  if (!lines.length) return;
  $('#pickup').selectedIndex = pickup;
  $('#pickup').onchange = event => pickup = event.target.selectedIndex;
  panel.querySelectorAll('[data-delta]').forEach(button => button.onclick = () => {
    const {index,delta} = button.dataset;
    change(Number(index), Number(delta));
    panel.querySelector(`[data-index="${index}"][data-delta="${delta}"]:enabled`)?.focus();
  });
  $('#draft').onclick = () => preview('Pickup request', [
    'Hi Bloom! Could I pick this up on your next open day?',windows[pickup],'',
    ...lines.map(line=>line.qty+' × '+line.name+' — '+rupees(line.amount)),'','Total: '+total
  ].join('\n'),openBasket);
}
$('#bag').onclick = openBasket;
render();
