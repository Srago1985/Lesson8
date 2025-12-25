function createDeleteButton() {
    const btn = document.createElement('button');
    btn.appendChild(document.createTextNode('Delete'));
    btn.style.marginLeft = '10px';
    btn.style.color = 'red';
    btn.onclick = function (e) {
        e.target.parentElement.remove();
    }
    return btn;
}