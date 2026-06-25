let user;

// Set commands
let commands = {
    apt: (a) => {
        let args = a.split(' ');
        if (args[1] == "install") {}
    },
    neofetch: () => {
        console.info("no ideas lmfao")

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
          commands[cmd][arg];
        } catch(e) {
            console.error(`bash: ${cmd}: command not found`)
        }
    }
}
let test = new Terminal("root");
test.run("neofetch")