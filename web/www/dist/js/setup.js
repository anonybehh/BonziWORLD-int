function sanitize(text) {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll("\"", "&quot;")
        .replaceAll("'", "&apos;");
}
let lastZ = 1;
let dragged = null;
let dragX = 0;
let dragY = 0;
let chatLogDragged = false;
class Dialog {
    constructor(opt = {}) {
        if (opt.title == null) opt.title = "Window";
        opt.width = opt.width || 400;
        opt.height = opt.height || 300;
        opt.closebuttondisabled = opt.closebuttondisabled || false;
        this.x = opt.x || 0;
        this.y = opt.y || 0;
        this.onclose = opt.onclose || (() => {});
        this.element = document.createElement("div");
        if (opt.class) this.element.className = opt.class;
        this.element.classList.add("window");
        this.element.innerHTML = `
        <div class="window_header">
        ${sanitize(opt.title)}
        ${opt.closebuttondisabled ? '<div class="window_close"></div>' : ""}
        </div>
        <div class="window_body">
        <div class="window_content">
        </div>
        </div>
        `;
        this.move(this.x, this.y);
        this.element.style.position = "absolute";
        this.element.style.zIndex = lastZ++ + 9999;
        this.element.querySelector(".window_header").onpointerdown = (e) => {
            dragged = this;
            dragX = e.pageX - this.x;
            dragY = e.pageY - this.y;
        };
        if (opt.closebuttondisabled) {
        this.element.querySelector(".window_close").onclick = () => {
            this.element.remove();
            this.onclose();
        };
    }
        this.element.style.width = `${opt.width}px`;
        this.element.style.height = `${opt.height}px`;
        this.element.querySelector(".window_content").innerHTML = opt.html;
        content.appendChild(this.element);
    }

    move(x, y) {
        this.x = x;
        this.y = y;
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;
    }
}
window.onpointermove = (e) => {
    if (dragged) {
        dragged.move(e.pageX - dragX, e.pageY - dragY);
    }
    if (chatLogDragged) {
        window.onresize();
        chat_log.style.width = `${e.pageX - dragX}px`;
    }
};
window.onpointerup = () => {
    dragged = null;
    chatLogDragged = false;
};
let dialog = new Dialog({
   title: "BonziSETUP",
   html: `
   <style>
   .pad {
   padding: 10px;
   }
   </style>
   <div class="pad">
   Welcome to the BonziWORLD setup! Please click Start to start the setup, or, click Skip to skip the setup!<br>
   <button class="start">Start</button><button class="skip">Skip</button>
   </div>
   `,
   x: 500,
   y: 500
});
let ele = dialog.element;
ele.querySelector(".start").onclick = () => {
    ele.remove();
    let dialog2 = new Dialog({
           title: "BonziSETUP",
   html: `
   <style>
   .pad {
   padding: 10px;
   }
   </style>
   <div class="pad">
   Rules:<br>1. Do NOT post porn or gore. <br>2. Do not act retarded. <br>3. Do NOT beg for kingword or godword.<br>
   <button class="k">Ok</button>
   </div>
   `,
   x: 500,
   y: 500
    });
    let ele2 = dialog2.element;
    ele2.querySelector(".k").onclick = () => {
        ele2.remove();
            new Dialog({
           title: "BonziSETUP",
   html: `
   <style>
   .pad {
   padding: 10px;
   }
   </style>
   <div class="pad">
    <h1>Installing BonziWORLD...</h1><br>
    <progress></progress>
   </div>
   `,
   x: 500,
   y: 500
    });  
    setTimeout(() => {
         window.location.href = "./"
    }, 50000)
    }
}
ele.querySelector(".skip").onclick = () => {
    window.location.href = "./chat.html"
}