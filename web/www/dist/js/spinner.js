class Boss {
    constructor(a) {
       this.name = a.name;
       this.boss = document.createElement("div");
       this.boss.classList.add("bonzi_boss");
       this.background = document.getElementById("content");
       this.background.appendChild(this.boss);
       this.boss.style.backgroundImage = `url(../../img/agents/pope.png)`;
       this.boss.style.height = "160px";
       this.boss.style.width = "200px"
    }
}