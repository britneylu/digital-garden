const musicTypes = document.getElementById('music-types');
const musicShelf = document.getElementById('music-content');
const musicEnglish = document.documentElement.lang === 'en';
const musicLabels = { all: musicEnglish ? 'All' : '全部', rnb: 'R&B', kpop: 'K-Pop', cpop: 'C-Pop', pop: 'Pop' };
const records = document.createElement('div');
records.className = 'records';
let sleeve = 0;
for (const [category, tracks] of Object.entries(musicData)) {
    const button = musicTypes.querySelector('[data-category="' + category + '"]');
    const label = document.createElement('span');
    label.textContent = musicLabels[category];
    const count = document.createElement('small');
    count.textContent = musicEnglish ? tracks.length + ' picks' : tracks.length + ' 条收藏';
    label.append(count);
    button.append(label);
    button.onclick = () => {
        musicTypes.hidden = true;
        musicShelf.hidden = false;
        // Reuse the filter click handler so the selected button and visible records stay in sync.
        const selected = filters.querySelector('[data-key="' + category + '"]');
        selected.click();
        selected.focus({ preventScroll: true });
        backToMusic.onclick = () => {
            musicShelf.hidden = true;
            musicTypes.hidden = false;
            button.focus({ preventScroll: true });
        };
    };
    for (const track of tracks) {
        const link = document.createElement('button');
        link.type = 'button';
        link.className = 'record-link';
        link.dataset.category = category;
        link.onclick = () => playTrack(track, link);
        // The sleeve sprite has six columns and three rows. Background positions step by 20% and 50%.
        link.style.setProperty('--cover', (sleeve % 6) * 20 + '% ' + (Math.floor(sleeve / 6) % 3) * 50 + '%');
        sleeve++;
        link.innerHTML = `
            <span class="sleeve" aria-hidden="true"></span>
            <span class="track"><strong></strong><span></span><small></small></span>
            <span class="listen" aria-hidden="true"></span>`;
        link.querySelector('strong').textContent = track.name;
        link.querySelector('.track span').textContent = track.singer;
        link.querySelector('small').textContent = track.genre;
        records.append(link);
    }
}
const backToMusic = document.createElement('button');
backToMusic.className = 'back-btn';
backToMusic.textContent = musicEnglish ? 'Back to categories' : '返回分类';
musicShelf.append(backToMusic, records);
const filters = addFilters(records, musicEnglish ? 'Music genre' : '音乐分类', musicLabels, link => link.dataset.category);
