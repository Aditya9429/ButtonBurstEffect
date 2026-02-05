function burst(e) {
    const btn = e.target;
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 25; i++) {
        let bubble = document.createElement("span")
        bubble.className = "bubble"

        bubble.style.left = centerX + "px";
        bubble.style.top = centerY + "px";

        let angle = Math.random() * 2 * Math.PI;
        let distance = 80 + Math.random() * 40;

        let x = Math.cos(angle) * distance + "px";
        let y = Math.sin(angle) * distance + "px";

        bubble.style.setProperty('--x', x);
        bubble.style.setProperty("--y", y);

        document.body.appendChild(bubble);
        setTimeout(() => bubble.remove(), 900)

    }
}