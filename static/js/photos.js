const photoWall = document.querySelector('.photo-container');
const photoEnglish = document.documentElement.lang === 'en';
const prints = [...photoWall.children];
const years = { all: photoEnglish ? 'All' : '全部' };
for (const print of prints) {
    // Read the ISO date, independent of how each language formats the visible caption.
    const year = print.querySelector('time').dateTime.slice(0, 4);
    print.dataset.year = 'y' + year;
    years[print.dataset.year] = year;
}
addFilters(photoWall, photoEnglish ? 'Photo year' : '拍摄年份', years, print => print.dataset.year);

const viewer = document.createElement('dialog');
viewer.className = 'photo-viewer';
viewer.setAttribute('aria-labelledby', 'photo-title');
viewer.innerHTML = `
    <div class="photo-tools">
        <button type="button" class="previous">${photoEnglish ? 'Previous' : '上一张'}</button>
        <span></span>
        <button type="button" class="next">${photoEnglish ? 'Next' : '下一张'}</button>
        <button type="button" class="dismiss" aria-label="${photoEnglish ? 'Close' : '关闭'}">×</button>
    </div>
    <div aria-live="polite">
        <img alt="">
        <h3 id="photo-title"></h3>
        <div class="memory"></div>
    </div>`;
document.body.append(viewer);
let currentPrint;

function showPrint(print) {
    const visible = prints.filter(item => !item.hidden);
    currentPrint = print;
    const original = print.querySelector('img');
    const photo = viewer.querySelector('img');
    photo.src = original.src;
    photo.alt = original.alt;
    viewer.querySelector('#photo-title').textContent = print.querySelector('.photo-name').textContent;
    viewer.querySelector('.memory').replaceChildren(
        print.querySelector('time').cloneNode(true),
        print.querySelector('.photo-detail p').cloneNode(true)
    );
    viewer.querySelector('.photo-tools span').textContent =
        (visible.indexOf(print) + 1) + ' / ' + visible.length;
    viewer.querySelector('.previous').disabled = viewer.querySelector('.next').disabled = visible.length === 1;
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
}

// Wrap around within the selected year, skipping photos hidden by the filter.
function changePhoto(step) {
    const visible = prints.filter(item => !item.hidden);
    showPrint(visible[(visible.indexOf(currentPrint) + step + visible.length) % visible.length]);
}
for (const print of prints) {
    const summary = print.querySelector('summary');
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.onclick = event => {
        // Use the viewer instead of expanding the details element. Without JavaScript the caption still opens inline.
        event.preventDefault();
        showPrint(print);
    };
}
viewer.querySelector('.previous').onclick = () => changePhoto(-1);
viewer.querySelector('.next').onclick = () => changePhoto(1);
viewer.querySelector('.dismiss').onclick = () => viewer.close();
viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') changePhoto(-1);
    if (event.key === 'ArrowRight') changePhoto(1);
};
viewer.onclick = event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
};
