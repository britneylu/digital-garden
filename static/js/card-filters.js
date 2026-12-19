function addMovieFilters(grid) {
    const english = document.documentElement.lang === 'en';
    const labels = english
        ? { all: 'All', CN: 'Chinese', US: 'American', KR: 'Korean' }
        : { all: '全部', CN: '中国', US: '美国', KR: '韩国' };
    addFilters(grid, english ? 'Country of origin' : '按国家筛选', labels, card => card.dataset.country);
}

function addFoodFilters(grid) {
    const english = document.documentElement.lang === 'en';
    // The displayed cuisine is also the filter key, so identical labels share one button.
    const cuisine = card => card.querySelector('.cuisine').textContent;
    const labels = { all: english ? 'All' : '全部' };
    for (const card of grid.children) labels[cuisine(card)] = cuisine(card);
    addFilters(grid, english ? 'Food category' : '按美食类型筛选', labels, cuisine);
}

// Call after rendering all cards. Counts use the initial set of direct children, including hidden cards.
function addFilters(grid, groupLabel, labels, categoryOf) {
    const cards = Array.from(grid.children);
    const filters = document.createElement('div');
    filters.className = 'card-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', groupLabel);

    for (const [key, label] of Object.entries(labels)) {
        const matches = card => key === 'all' || categoryOf(card) === key;
        const count = cards.filter(matches).length;
        const button = document.createElement('button');
        button.dataset.key = key;
        button.type = 'button';
        button.textContent = label + ' (' + count + ')';
        button.disabled = count === 0;
        button.setAttribute('aria-pressed', key === 'all');
        button.onclick = () => {
            for (const option of filters.children) {
                option.setAttribute('aria-pressed', option === button);
            }
            for (const card of cards) card.hidden = !matches(card);
            // Reset the swipeable row and center the selected filter when the buttons overflow.
            grid.scrollLeft = 0;
            if (filters.scrollWidth > filters.clientWidth) {
                filters.scrollLeft = button.getBoundingClientRect().left
                    - filters.getBoundingClientRect().left + filters.scrollLeft
                    - (filters.clientWidth - button.offsetWidth) / 2;
            }
        };
        filters.appendChild(button);
    }
    grid.before(filters);
    return filters;
}

addFoodFilters(document.querySelector('#food .picnic'));
