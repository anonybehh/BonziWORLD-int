let user;

// Set commands
let commands = {
    apt: (a) => {
        let args = a.split(' ');
        if (args[1] == "install") {

        }
    },
    neofetch: () => {
        console.info(`
               +oossssoo+                  ${user}
        +ssssssssssssssssss+:b             -------------- 
      -+ssssssssssssssssssyyssss+-         OS: Bonzibuntu 26.01
    .ossssssssssssssssssdMMMNysssso.       Distro: Bonzibuntu
    ssssssssssshdmmNNmmyNMMMMhssssss       Host: node.js
  +ssssssssshmydMMMMMMMNddddyssssssss+     Kernel: undefinied
  sssssssshNMMMyhhyyyyhmNMMMNhssssssss     Packages: undefined
.ssssssssdMMMNhsssssssssshNMMMdssssssss.   Shell: bash
+sssshhhyNMMNyssssssssssssyNMMMysssssss+   Resolution: ????x???? 
ossyNMMMNyMMhsssssssssssssshmmmhssssssso   WM: html 
ossyNMMMNyMMhsssssssssssssshmmmhssssssso   WM Theme: Yaru-dark 
+sssshhhyNMMNyssssssssssssyNMMMysssssss+   Theme: Yaru-dark
.ssssssssdMMMNhsssssssssshNMMMdssssssss.   Icons: Bonzibuntu
  sssssssshNMMMyhhyyyyhdNMMMNhssssssss     Terminal: BonziTERMINAL
  +sssssssssdmydMMMMMMMMddddyssssssss      Terminal Font: Ubuntu Mono 12 
    ssssssssssshdmNNNNmyNMMMMhssssss       CPU: (8) @ Unknown
    .ossssssssssssssssssdMMMNysssso.       Memory: ?/?
      -+sssssssssssssssssyyyssss-
        :+ssssssssssssssssss:                                   
             .-+oossssoo+-     `                                  



)

    },
    "bw-session-logout": () => {
         console.log("bw-session.js: Logging out....");
         try {
            window.close()
         } catch (e) {
            console.error("bw-session.js: "+new Error("Cannot logout."))
         }
    }
};
class Terminal {
    constructor(b) {
        this.name = b;
        this.user = b+"@bonziworld.qzz.io";
        user = this.user;
        console.log('Welcome to the BonziTERMINAL!')
    }
    run(cmd, arg) {
        try  {
          commands[cmd](arg);
        } catch(e) {
            console.error(`bash: ${cmd}: command not found`)
        }
    }
}
let test = new Terminal("ideal");
test.run("neofetch");