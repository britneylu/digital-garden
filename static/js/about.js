const modal = document.getElementById("readmeModal");
document.getElementById("openReadme").onclick = () => {
    modal.showModal();
    modal.scrollTop = 0;
};
modal.querySelector(".close").onclick = () => modal.close();
modal.onclick = event => {
    if (event.target.closest('.garden-index a')) modal.close();
    if (event.target !== modal) return;
    // Backdrop clicks target the dialog too. Check the bounds so clicks on its padding keep it open.
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
};
