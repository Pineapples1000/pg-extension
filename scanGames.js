(async () => {
    const objs = Array.from(document.querySelectorAll(".game-title"));
    const urls = Array.from(document.querySelectorAll(".game-title")).map(el => el.href).filter(Boolean);
    const delay = ms => new Promise(r => setTimeout(r, ms));
    console.log(`There are ${urls.length} games on this page.`);
    for (var i = 0; i < urls.length; i++) {
        await delay(Math.min(i, 1)*500);
        try {
            const response = await fetch(urls[i], {credentials: "include"});
            const html = await response.text();
            if (html.includes("You have already scored all points")) {
                objs[i].style.color = "rgba(0, 255, 0, 1)";
            } else {
                objs[i].style.color = "rgba(255, 0, 0, 1)";
            }
        } catch (err) {
            objs[i].style.color = "rgba(255, 183, 0, 1)";
        }
    }
})();
let answers = document.getElementsByClassName("answer-area");
if (answers.length > 0) {
    answers[0].style.userSelect = "text";
}