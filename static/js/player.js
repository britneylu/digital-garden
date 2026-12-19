// Keep the player outside the music shelf so changing filters or returning to categories preserves playback.
const gardenPlayer = document.createElement('aside');
gardenPlayer.className = 'garden-player';
gardenPlayer.hidden = true;
const local = (en, zh) => musicEnglish ? en : zh;
gardenPlayer.setAttribute('aria-label', local('Music previews', '音乐试听'));
gardenPlayer.innerHTML = `
    <div class="deck-bar">
        <img src="./static/images/style/record.png" width="32" height="32" alt="">
        <strong aria-live="polite"></strong>
        <button type="button" data-action="collapse"></button>
        <button type="button" data-action="close" aria-label="${local('Stop and close','停止并关闭')}">×</button>
    </div>
    <div class="player-screen"></div>
    <div class="deck-tools">
        <button type="button" data-action="previous">${local('Previous','上一首')}</button>
        <button type="button" data-action="shuffle">${local('Shuffle','随机')}</button>
        <button type="button" data-action="next">${local('Next','下一首')}</button>
        <a target="_blank" rel="noopener">Spotify</a>
    </div>`;
document.body.append(gardenPlayer);
const screenArea = gardenPlayer.querySelector('.player-screen');
const deckControl = action => gardenPlayer.querySelector('[data-action="' + action + '"]');
const collapse = deckControl('collapse');
let selectedTrack;

// Minimizing keeps the Spotify iframe mounted. Closing the player removes it to stop playback.
function setCompact(compact) {
    screenArea.hidden = compact;
    collapse.textContent = compact ? '+' : '−';
    collapse.setAttribute('aria-expanded', String(!compact));
    collapse.setAttribute('aria-label', compact ? local('Expand','展开') : local('Minimize','收起'));
}
collapse.onclick = () => setCompact(!screenArea.hidden);

function playTrack(track, button) {
    setCompact(false);
    // Reopening the current track should preserve its playback position.
    if (button !== selectedTrack) {
        selectedTrack?.removeAttribute('aria-current');
        selectedTrack = button;
        button.setAttribute('aria-current', 'true');
        const frame = document.createElement('iframe');
        frame.title = track.name + ' — ' + track.singer;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.src = 'https://open.spotify.com/embed/' + track.spotify;
        frame.height = track.spotify.startsWith('album/') ? 352 : 80;
        gardenPlayer.querySelector('strong').textContent = frame.title;
        gardenPlayer.querySelector('a').href = 'https://open.spotify.com/' + track.spotify;
        gardenPlayer.hidden = false;
        screenArea.replaceChildren(frame);
    }
    if (document.activeElement === button) screenArea.firstChild.focus({preventScroll:true});
}

function stepTrack(direction) {
    // Build the queue from the current filter. A previously selected track may now be outside it.
    const queue = Array.from(records.children).filter(link => !link.hidden);
    const index = queue.indexOf(selectedTrack);
    let next;
    if (direction === 'shuffle') {
        const choices = queue.filter(link => link !== selectedTrack);
        next = choices[Math.floor(Math.random() * choices.length)] || queue[0];
    } else if (direction === 'previous') {
        next = index <= 0 ? queue.at(-1) : queue[index - 1];
    } else {
        next = queue[(index + 1) % queue.length];
    }
    next?.click();
}
for (const action of ['previous', 'shuffle', 'next']) {
    deckControl(action).onclick = () => stepTrack(action);
}
deckControl('close').onclick = () => {
    screenArea.replaceChildren();
    gardenPlayer.hidden = true;
    selectedTrack.removeAttribute('aria-current');
    // Return keyboard focus to a visible control even if the user changed categories.
    const target = musicShelf.hidden ? musicTypes.querySelector('button')
        : selectedTrack.hidden ? backToMusic : selectedTrack;
    selectedTrack = null;
    target.focus({ preventScroll: true });
};
