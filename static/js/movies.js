function movieCard(item) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.country = item.country;
    card.innerHTML = `
        <div class="tv-frame"><img alt=""></div>
        <div class="tv-notes">
            <h3></h3>
            <div class="pixel-rating" role="img"></div>
            <p></p>
        </div>`;
    const poster = card.querySelector('img');
    poster.src = item.img;
    poster.alt = item.name;
    const title = card.querySelector('h3');
    title.textContent = item.name;
    if (item.premiere) {
        const date = document.createElement('time');
        date.dateTime = item.premiere;
        date.textContent = localized('首播', 'Premiered') + ' · ' + item.premiere.replaceAll('-', '.');
        title.after(date);
    }
    card.querySelector('p').textContent = item.comment;

    const rating = card.querySelector('.pixel-rating');
    if (!item.rating) {
        rating.remove();
        return card;
    }
    // Only filled stars count toward the accessible score. Both kinds are drawn as pixel icons.
    const score = item.rating.split('★').length - 1;
    rating.setAttribute('aria-label', localized('评分', 'Rating') + ' ' + score + '/5');
    for (const star of item.rating) {
        const icon = document.createElement('span');
        icon.className = star === '★' ? 'filled' : 'empty';
        rating.append(icon);
    }
    return card;
}

const movieTypes = document.getElementById('movie-types');
const movieContent = document.getElementById('movie-content');
for (const button of movieTypes.querySelectorAll('button')) {
    button.onclick = () => {
        const back = document.createElement('button');
        back.className = 'back-btn';
        back.textContent = localized('返回分类', 'Back to categories');
        back.onclick = () => {
            movieContent.hidden = true;
            movieTypes.hidden = false;
            button.focus({ preventScroll: true });
        };
        // Each category gets its own grid so country counts reflect only the selected category.
        const grid = document.createElement('div');
        grid.className = 'card-container';
        const category = button.dataset.category;
        const items = movieData[category].slice();
        // ISO dates sort chronologically as strings. Keep undated additions at the end.
        if (category === 'tv') {
            items.sort((a, b) => (b.premiere || '').localeCompare(a.premiere || ''));
        }
        grid.append(...items.map(movieCard));
        movieContent.replaceChildren(back, grid);
        addMovieFilters(grid);
        movieTypes.hidden = true;
        movieContent.hidden = false;
        back.focus({ preventScroll: true });
    };
}
