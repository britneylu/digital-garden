const quoteList = document.getElementById('all-quotes');
const toggleQuotes = document.querySelector('[aria-controls="all-quotes"]');
const motionControl = document.querySelector('.quote-motion');
const shuffleQuote = document.getElementById('shuffle-quote');

for (const quote of allQuotes) {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = '<p class="chinese" lang="zh-CN"></p><p class="english" lang="en"></p>';
    card.querySelector('.chinese').textContent = quote.zh;
    card.querySelector('.english').textContent = quote.en;
    quoteList.append(card);
}

toggleQuotes.onclick = () => {
    const expanded = quoteList.hidden;
    quoteList.hidden = !expanded;
    motionControl.hidden = !expanded;
    toggleQuotes.setAttribute('aria-expanded', String(expanded));
    toggleQuotes.textContent = expanded ? localized('收起', 'Hide') : localized('展开全部', 'See all');
};

let lastQuote;
function showRandomQuote() {
    // Exclude the previous quote without retrying random picks, even when the list has just one entry.
    const choices = allQuotes.filter(quote => quote !== lastQuote);
    const quote = choices[Math.floor(Math.random() * choices.length)];
    if (!quote) return;
    lastQuote = quote;
    for (const [id, text] of [['rq-chinese', quote.zh], ['rq-english', quote.en]]) {
        const line = document.getElementById(id);
        line.textContent = text;
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            line.animate([{ opacity: 0 }, { opacity: 1 }], 300);
        }
    }
}
shuffleQuote.onclick = showRandomQuote;
showRandomQuote();
