// Private :-)
const log = require("./log.js").log;
const Ban = require("./ban.js");
const Utils = require("./utils.js");
const io = require('./index.js').io;
const settings = require(__dirname + "/json/settings.json");
const sanitize = require("sanitize-html");
const sleep = require("util").promisify(setTimeout);
const axios = require('axios').default;
const fs = require('fs');
let shopitems = {
    nintendoswitch: {
        title: "Nintendo Switch",
        cost: 300,
        onaction: function(user) {
            user.public.hat = "switch";
             user.room.updateUser(user);
        }
    },
    king: {
        // why did i add this
        title: "Getting High",
        cost: 800,
        onaction: function(user) {
            user.public.hat = "high";
            user.socket.emit("gettinghigh");
            user.room.updateUser(user);
        }
    },
};
let codes = {
    payyaha0: {
        action: (use) => {
            /* use.public.hat = ["labubu", "possessed"] 
            sorry but nahhhh
            */
        }
    }
}
let bnap_store = {
    apps: {
        discord: {
            name: "Discord on Bonzibuntu",
            action: function(user) {
                user.emit("apt", {install: "discord"});
            }
        }
    }
};
let currentTime = 0;
let shows = ["family_guy1", "family_guy2", "family_guy3", "futurama", "south_park_1", "the_clevand_show", "the_simpsons_1", "the_simpsons_2", "rugrats_1"];
let IDs = ["1.mp4", "2.mkv", "3.mp4"];
let Commercials = ["1.mp4", "2.mp4", "3.mp4", "4.mp4"];
let ad = false;
let adsended = false;
let rand = Math.floor(Math.random()*40);
//const http = require('http');
//const https = require('https');

let Bonzinormalhats = ["tophat", "bowtie", "scary", "bfdi", "bowtie"];
let blesshat = [];
// Variable for toggling Replit mode
const isReplit = settings.isReplit;

if (isReplit === true) {
	var port = 80;
} else {
	var port = process.env.port || settings.port;
}

process.on("uncaughtException", (err) => {
        console.log(err.stack);
        throw err;
});


// >fuck off bozoworlde- ACK!
// fuck off seamus
function sanitizeHTML(string){
return string
    .replaceAll("&",  "&amp;")
    .replaceAll("#",  "&num;")
    .replaceAll("\"", "&quot;");
}
function sanitizeHTML2(string){
return string
    .replaceAll("&",  "&amp;")
    .replaceAll("#",  "&num;")
    .replaceAll("\"", "&quot;");
}
function sanitizeHTML3(text) {
    return text
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
}
var onCooldown = false;
var onloginCooldown = false;
var registerCool = false;
var registerCooldwn;
let roomsPublic = [];
let rooms = {};
let usersAll = [];
let sockets = [];
var ips = [];
var noflood = [];
let mutes = Ban.mutes;
var colorBlacklist = [];
let blacklist = [
    "idealgay",
    "IdealGAY",
    "IDEALGAY",
    "idealGAY",
    "idealfaggot",
    "IDEALFAGGOT",
    "idealFAGGOT",
    "IdealFAGGOT",
    "nigg",
    "NIGG",
    "Nigg"
];
//var Filter = require('bad-words'),
//    filter = new Filter();
// we aren't 5 year olds
// filter.say("fuck you! yay haha!")

// https://stackoverflow.com/questions/3144711/find-the-time-left-in-a-settimeout
function getTimeLeft(timeout) {
    return Math.ceil((timeout._idleStart + timeout._idleTimeout - Date.now()) / 1000);
}
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min); // The maximum is exclusive and the minimum is inclusive
}

exports.beat = function () {
    io.on("connection", function (socket) {
            if(socket.handshake.query.version == settings.version && socket.handshake.query.channel == settings.channel) {
                new User(socket);
            } else {
                io.use((socket, next) => {
                    next(new Error('authentication_failed'));
                    setTimeout(() => { socket.disconnect(true); }, 3000);
                });
            }
    });
};

var settingsSantize = {
    allowedTags: ["h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "p", "a", "ul", "ol", "nl", "li", "b", "i", "strong", "em", "strike", "code", "hr", "br", "div", "table", "thead", "caption", "tbody", "tr", "th", "td", "pre", "iframe", "marquee", "button", "input", "details", "summary", "progress", "meter", "font", "span", "select", "option", "abbr", "acronym", "adress", "article", "aside", "bdi", "bdo", "big", "center", "site", "data", "datalist", "dl", "del", "dfn", "dialog", "dir", "dl", "dt", "fieldset", "figure", "figcaption", "header", "ins", "kbd", "legend", "mark", "nav", "optgroup", "form", "q", "rp", "rt", "ruby", "s", "sample", "section", "small", "sub", "sup", "template", "textarea", "tt", "u"],
    allowedAttributes: {
        a: ["href", "name", "target"],
        p: ["align"],
        table: ["align", "border", "bgcolor", "cellpadding", "cellspadding", "frame", "rules", "width"],
        tbody: ["align", "valign"],
        tfoot: ["align", "valign"],
        td: ["align", "colspan", "headers", "nowrap"],
        th: ["align", "colspan", "headers", "nowrap"],
        textarea: ["cols", "dirname", "disabled", "placeholder", "maxlength", "readonly", "required", "rows", "wrap"],
        pre: ["width"],
        ol: ["compact", "reversed", "start", "type"],
        option: ["disabled"],
        optgroup: ["disabled", "label", "selected"],
        legend: ["align"],
        li: ["type", "value"],
        hr: ["align", "noshade", "size", "width"],
        fieldset: ["disabled"],
        dialog: ["open"],
        dir: ["compact"],
        bdo: ["dir"],
        marquee: ["behavior", "bgcolor", "direction", "width", "height", "loop", "scrollamount", "scrolldelay"],
        button: ["disabled"],
        input: ["value", "type", "disabled", "maxlength", "max", "min", "placeholder", "readonly", "required", "checked"],
        details: ["open"],
        div: ["align"],
        progress: ["value", "max"],
        meter: ["value", "max", "min", "optimum", "low", "high"],
        font: ["size", "family", "color"],
        select: ["disabled", "multiple", "require"],
        ul: ["type", "compact"],
        "*": ["hidden", "spellcheck", "title", "contenteditable", "data-style"],
    },
    selfClosing: ["img", "br", "hr", "area", "base", "basefont", "input", "link", "meta", "wbr"],
    allowedSchemes: ["http", "https", "ftp", "mailto", "data"],
    allowedSchemesByTag: {},
    allowedSchemesAppliedToAttributes: ["href", "src", "cite"],
    allowProtocolRelative: true,
};

const { join } = require("path");
const { Webhook, MessageBuilder } = require("discord-webhook-node");
let hooks = ["https://discord.com/api/webhooks/1461445937493967055/XMmHxZMlnV15cf9sCJiqJ3ZVC3GPbN3i6psMoUV0xRb1jyNP1r9gC9n1QMb6zoZygdhS"];
// Send MSGs to asscord /j
function sendToDiscord(e) {
      hooks.forEach(webhooks => {
            let sender = new Webhook(webhooks, {
                throwErrors: false
            });
            sender.setAvatar(e.avatar);
            sender.setUsername(e.name);
            sender.send(e.text);
      })
}
let currentshit = "./ids/"+IDs[Math.floor(Math.random() * IDs.length)];
var stickers = {
    sex: "the sex sticker has been removed",
    sad: "so sad",
    bonzi: "BonziBUDDY",
    host: "host is a bathbomb",
    spook: "ew im spooky",
    forehead: "you have a big forehead",
    ban: "i will ban you so hard right now",
    flatearth: "this is true, and you cant change my opinion loser",
    swag: "look at my swag",
    topjej: "toppest jej",
    cyan: "cyan is yellow",
    no: "fuck no",
    bye: "bye i'm fucking leaving",
    kiddie: "kiddie",
    big_bonzi: "you picked the wrong room id fool!",
    lol: "lol",
    flip: "fuck you",
    sans: "fuck you",
    crybaby: "crybaby",
};


var noflood = [];
const activeUsers = {};


function checkRoomEmpty(room) {
    if (room.users.length != 0) return;

    log.info.log('debug', 'removeRoom', {
        room: room
    });

    let publicIndex = roomsPublic.indexOf(room.rid);
    if (publicIndex != -1)
        roomsPublic.splice(publicIndex, 1);
    
    room.deconstruct();
    delete rooms[room.rid];
    delete room;
}

class Room {
    constructor(rid, prefs) {
        this.rid = rid;
        this.users = [];
        this.votes = {};
		this.prefs = prefs;
    }
	
	
    deconstruct() {
        try {
            this.users.forEach((user) => {
                user.disconnect();
            });
        } catch (e) {
            log.info.log('warn', 'roomDeconstruct', {
                e: e,
                thisCtx: this
            });
        }
        //delete this.rid;
        //delete this.prefs;
        //delete this.users;
    }

    isFull() {
        return this.users.length >= this.prefs.room_max;
    }

    join(user) {
        noflood.push(user.socket);
        user.socket.join(this.rid);
        this.users.push(user);
        this.updateUser(user);
         sendToDiscord({avatar: 'https://file.garden/aEdAIfTgcQeU-vnN/behh/purple.png', name: "BonziWORLD.int", text: user.public.name+" has just joined."})
    }

    leave(user) {
        sendToDiscord({avatar: 'https://file.garden/aEdAIfTgcQeU-vnN/behh/purple.png', name: "BonziWORLD.int", text: user.public.name+" has just left."})
        // HACK
        try {
            this.emit('leave', {
                 guid: user.guid
            });
     
            let userIndex = this.users.indexOf(user);
     
            if (userIndex == -1) return;
            this.users.splice(userIndex, 1);
     
            checkRoomEmpty(this);
        } catch(e) {
            log.info.log('warn', 'roomLeave', {
                e: e,
                thisCtx: this
            });
        }
    }

    updateUser(user) {
		this.emit('update', {
			guid: user.guid,
			userPublic: user.public
        });
    }

    getUsersPublic() {
        let usersPublic = {};
        this.users.forEach((user) => {
            usersPublic[user.guid] = user.public;
        });
        return usersPublic;
    }

    emit(cmd, data) {
		io.to(this.rid).emit(cmd, data);
    }
}

function newRoom(rid, prefs) {
    rooms[rid] = new Room(rid, prefs);
    log.info.log('debug', 'newRoom', {
        rid: rid
    });
}


let godword_random = Utils.guidGen();
if (isReplit === true) {
	console.log('Godword:', godword_random)

	setInterval(function() {
		console.log('Godword:', godword_random)
	}, 60 * 1000); 
}

let kingword_random = Utils.guidGen();
if (isReplit === true) {
	console.log('Kingword:', kingword_random)

	setInterval(function() {
		console.log('Kingword:', kingword_random)
	}, 60 * 1000); 
}
let userCommands = {
    godmode: function (word) {
		if (isReplit === true) {
			var bonzi_godword = godword_random;
		} else {
			var bonzi_godword = this.room.prefs.godword;
		}
		let success = word == bonzi_godword;
			if (success) {
				this.private.runlevel = 3;
				this.socket.emit("runlevel", 3);
			}
			log.info.log("info", "godmode", {
				guid: this.guid,
				success: success,
			});
	},
    kingmode: function (word) {
		if (isReplit === true) {
			var kingword_godword = kingword_random;
		} else {
			var kingword_godword = this.room.prefs.kingword;
		}
		let success = word == kingword_godword;
			if (success) {
				this.private.runlevel = 2;
				this.socket.emit("runlevel", 2);
			}
			log.info.log("info", "godmode", {
				guid: this.guid,
				success: success,
			});
	},
    "sanitize": function() {
        let sanitizeTerms = ["false", "off", "disable", "disabled", "f", "no", "n"];
        let argsString = Utils.argsString(arguments);
        this.private.sanitize = !sanitizeTerms.includes(argsString.toLowerCase());
    },
    "joke": function() {
        if (this.public.isMuted) return;
        this.room.emit("joke", {
            guid: this.guid,
            rng: Math.random()
        });
    },
    "fact": function() {
        if (this.public.isMuted) return;
        this.room.emit("fact", {
            guid: this.guid,
            rng: Math.random()
        });
    },
	changelog: function () {
		this.socket.emit('alert', { title: "Changelog", msg: '<ul><li>Initial Release.\n', button:"Ok", sanitize: true });
	},
	effect: function (...txt) {
		if (txt[0] == "remove") txt = [""]
		this.public.effect = txt.join(" ")
	},
    sticker: function (sticker) {
        if (this.public.isMuted) return;
        if (Object.keys(stickers).includes(sticker)) {
            this.room.emit("talk", {
                text: sanitizeHTML(`<img class=no_selection src=img/icons/stickers/${sticker}.png draggable=false width=170>`),
                say: stickers[sticker],
                guid: this.guid,
            });
        } else {
            this.socket.emit('alert',{title:'Error 404',msg:'That sticker doesn\'t exist.',button:"Ok"});
        }
    },
    stopserver: function() {
        if (this.private.runlevel < 3) return;
        throw new Error("Server stopped.");
    },
    wtf: function () {
        if (this.public.isMuted) return;
        var wtf = [
             `IDEALGAY IS GROUNDED`,
`I WANT TO KILL BONZIBUDDY!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!`
        ];
        var num = Math.floor(Math.random() * wtf.length);
        this.room.emit("talk", {
            text: wtf[num],
            guid: this.guid,
        });
        /*
        u do NOT need ts
        this.room.emit("wtf", {
            text: wtf[num],
            guid: this.guid,
        });
        */
    },
    "youtube": function(vidRaw) {
        if (this.public.isMuted) return;
        if (vidRaw.includes("\"")) {return};
        if (vidRaw.includes("'")) {return};
        var vid = this.private.sanitize ? sanitize(sanitizeHTML(vidRaw)) : sanitizeHTML(vidRaw);
        this.room.emit("youtube", {
            guid: this.guid,
            vid: vid,
        });
    },
    "xss": function(...text) {
        if (this.private.runlevel < 2) return;
         var xss = text.join(" ");
         this.room.emit("talk", {
            text: xss,
            guid: this.guid
         })
    },
    "soundcloud": function(audRaw) {
        if (this.public.isMuted) return;
        if (audRaw.includes("\"")) {return};
        if (audRaw.includes("'")) {return};
        var aud = this.private.sanitize ? sanitize(sanitizeHTML(audRaw)) : sanitizeHTML(audRaw);
        this.room.emit("soundcloud", {
            guid: this.guid,
            aud: aud,
        });
    },
    "spotify": function(audRaw) {
        if (this.public.isMuted) return;
        if (audRaw.includes("\"")) {return};
        if (audRaw.includes("'")) {return};
        var aud = this.private.sanitize ? sanitize(sanitizeHTML(audRaw)) : sanitizeHTML(audRaw);
        this.room.emit("spotify", {
            guid: this.guid,
            aud: aud,
        });
    },
    "image": function (imgRaw) {
        if (this.public.isMuted) return;
        if (imgRaw.includes("\"")) {return};
        if (imgRaw.includes("'")) {return};
        var img = this.private.sanitize ? sanitize(sanitizeHTML(imgRaw)) : sanitizeHTML(imgRaw);
        this.room.emit("image", {
            guid: this.guid,
            img: img,
        });
    }, 
    "video": function (vidRaw) {
        if (this.public.isMuted) return;
        if (vidRaw.includes("\"")) {return};
        if (vidRaw.includes("'")) {return};
        var vid = this.private.sanitize ? sanitize(sanitizeHTML(vidRaw)) : sanitizeHTML(vidRaw);
        this.room.emit("video", {
            guid: this.guid,
            vid: vid,
        });
    },
    "audio": function (audRaw) {
        if (this.public.isMuted) return;
        if (audRaw.includes("\"")) {return};
        if (audRaw.includes("'")) {return};
        var aud = this.private.sanitize ? sanitize(sanitizeHTML(audRaw)) : sanitizeHTML(audRaw);
        this.room.emit("audio", {
            guid: this.guid,
            aud: aud,
        });
    },
    toppestjej: function () {
        if (this.public.isMuted) return;
        this.room.emit("talk", {
            text: `<div hidden style=display: none>- </div><img class=no_selection src=img/icons/bonzi/topjej.png draggable=false>`,
            say: "toppest jej",
            guid: this.guid,
        });
    },
    arcade: function () {
        this.socket.emit("arcade");
    },
    acid: function () {
        this.socket.emit("acid");
    },
    kick: function (data) {
        if (this.private.runlevel < 2) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
        
        let pu = this.room.getUsersPublic()[data];
        if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            target.socket.emit("kick", {
                reason: "You got kicked.",
            });
            target.disconnect();
        } else {
            this.socket.emit("alert", "The user you are trying to kick left. Get dunked on nerd");
        }
    },
    ban: function (data) {
        if (this.private.runlevel < 2) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
        
        let pu = this.room.getUsersPublic()[data];
        if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            if (target.getIp() == "::1") {
                Ban.removeBan(target.getIp());
            } else if (target.getIp() == "::ffff:127.0.0.1") {
                Ban.removeBan(target.getIp());
            } else {
                if (target.private.runlevel > 2 && this.getIp() != "::1" && this.getIp() != "::ffff:127.0.0.1") {
                    return;
                }
                Ban.addBan(target.getIp(), 24 * 3600, "You got banned.");
                target.socket.emit("ban", {
                    reason: data.reason,
                });
                target.disconnect();
            }
        } else {
            this.socket.emit("alert", "The user you are trying to ban left. Get dunked on nerd");
        }
    },
	"unban": function(ip) {
        if (this.private.runlevel < 3) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
		Ban.removeBan(ip)
		console.log('unbanned ' + ip);
    },
    nofuckoff: function (data) {
        if (this.private.runlevel < 3) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
		
        this.room.emit("nofuckoff", {
            guid: data,
        });
        var user = this;
        setTimeout(function () {
            let pu = user.room.getUsersPublic()[data];
            if (pu && pu.color) {
                let target;
                user.room.users.map((n) => {
                    if (n.guid == data) {
                        target = n;
                    }
                });
                setTimeout(function () {
                    target.disconnect();
                    target.socket.emit("kick", {
                        reason: "No fuck off<br><br><video style='border-radius: 3px;' src=\"https://cdn.discordapp.com/attachments/954050025170825237/1025126830845472798/DankVideo15.mp4\" autoplay loop width=380>",
						//reason: "No fuck off<br><audio style='display: none;' src=\"/sfx/no_fuck_off.mp3\" autoplay loop width=380>",
                    });
                }, 380);
            } else {
                user.socket.emit("alert", "The user you are trying to dissolve left. Get dunked on nerd");
            }
        }, 1084);
    },
    "blacklistcolor": function(data) {
        var user = this;
        let pu = user.room.getUsersPublic()[data];
            if (pu && pu.color) {
                let target;
                user.room.users.map((n) => {
                    if (n.guid == data) {
                        target = n;
                    }
                });
                if (!target.public.color.startsWith("http")) return;
                colorBlacklist.push(target.public.color);
                target.public.color = "red";
                target.public.name = "I AM SO RETARDED!";
                this.room.updateUser(target);
            } else {
                   user.socket.emit("alert", "No bonzi found to blacklist the color")
            }
    },
	"warn": function(ip, reason) {
        if (this.private.runlevel < 3) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
		Ban.warn(ip, reason)
		console.log('warning to ' + ip + ' ' + reason);
    },
    "report": function (ip, name, reason) {
		Ban.addReport(ip, name, reason, this.public.name, this.room.rid);
    },
    godlevel: function () {
        this.socket.emit("alert", "Your godlevel is: " + this.private.runlevel + ".");
    },
	behh: function () {
        if (this.public.isMuted) return;
		this.room.emit("talk", {
			text: "behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh behh ",
			guid: this.guid
		})
	},
    "linux": "passthrough",
    "pawn": "passthrough",
    "bees": "passthrough",
    "color": function(color) {
        if (this.public.statlocked) return;
        if (!color.startsWith("http"))
        color = color.toLowerCase();
        if (colorBlacklist.includes(color) || !color || !settings.bonziColors.includes(color) && !color.startsWith("http")) color = settings.bonziColors[Math.floor(Math.random() * settings.bonziColors.length)];
        this.public.color = color;
        this.room.updateUser(this);
    },
	pope: function() {
        if (this.public.statlocked) return;
		if (this.private.runlevel < 3) return;
			this.public.color = "pope";
            this.public.tag = "The owner";
			this.room.updateUser(this);
    },
    "hat": function() {
        let ret = Utils.argsString(arguments).split(" ");
       if (!ret.length) {
        this.public.hat = [];
       } else {
       let validhats = [];
       let AllowedHATS = [...Bonzinormalhats];
       for (let i = 0; i < Math.min(ret.length, 3); i++) {
        const hatName = ret[i].toLowerCase();
        if (AllowedHATS.includes(hatName)) {
            validhats.push(hatName);
            this.public.hat = validhats;
        } else {
            console.error("BonziERROR: Hat not found")
        }
         if (validhats.length >= 3) return;
      }
    }
      
       this.room.updateUser(this);
    },
    king: function() {
        if (this.public.statlocked) return;
		if (this.private.runlevel < 2) return;
			this.public.color = "king";
            this.public.tag = "King";
			this.room.updateUser(this);
    },
    "asshole": function() {
        this.room.emit("asshole", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments)),
        });
    },
    "owo": function() {
        this.room.emit("owo", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments)),
        });
    },
    "uwu": function () {
        this.room.emit("uwu", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments)),
        });
    },
    "welcome": function () {
        this.room.emit("welcome", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments)),
        });
    },
    "triggered": "passthrough",
    "twiggered": "passthrough",
    "vaporwave": function() {
        this.socket.emit("vaporwave");
        this.room.emit("youtube", {
            guid: this.guid,
            vid: "_HJ9LdmppYU"
        });
    },
    "unvaporwave": function() {
        this.socket.emit("unvaporwave");
    },
    "name": function() {
        if (this.public.statlocked) return;
        let argsString = Utils.argsString(arguments);
        if (argsString.length > this.room.prefs.name_limit)
            return;
        if (argsString.includes("{COLOR}")) {
            argsString = this.public.color;
        }
        if (argsString.includes("{NAME}")) {
            return;
        }
        if (argsString.includes("{ROOM}")) {
            argsString = sanitizeHTML2(this.room.rid.slice(0,16));
        }
        if (argsString.includes("'")) {
            return;
        }
        if (argsString.includes("\"")) {
            return;
        }

        let name = argsString || this.room.prefs.defaultName;
        this.public.name = this.private.sanitize ? sanitize(name) : name;
        this.room.updateUser(this);
    },
    "tag": function() {
        if (this.public.statlocked) return;
        let argsString = Utils.argsString(arguments);
        if (argsString.length > this.room.prefs.status_limit)
            return;
        if (argsString.includes("{COLOR}")) {
            argsString = this.public.color;
        }
        if (argsString.includes("{NAME}")) {
            argsString = sanitizeHTML2(this.public.name);
        }
        if (argsString.includes("{ROOM}")) {
            argsString = sanitizeHTML2(this.room.rid.slice(0,16));
        }
        if (argsString.includes("\"")) {
            return;
        }
        if (argsString.includes("'")) {
            return;
        }

        let status = argsString;
        this.public.tag = this.private.sanitize ? sanitize(status) : status;
        this.room.updateUser(this);
    },
    announce: function() {
        if (this.private.runlevel < 1) return;
        this.room.emit("announce", {
            from: this.public.name,
            content: this.private.sanitize ? sanitize(Utils.argsString(arguments)) : Utils.argsString(arguments)
        })
    },
    limit: function (room_num) {
        if (this.private.runlevel < 3) {
            this.socket.emit("alert", "This command requires administrator privileges");
            return;
        }
        room_num = parseInt(room_num);

        if (isNaN(room_num)) {
            this.socket.emit("alert", "Ur drunk lel");
            return;
        }

        this.prefs.room_max = room_num;

        this.room.emit("alert", "The max limit of this room is now " + this.prefs.room_max);
    },
    "pitch": function(pitch) {
        pitch = parseInt(pitch);

        if (isNaN(pitch)) return;

        this.public.pitch = Math.max(
            Math.min(
                parseInt(pitch),
                this.room.prefs.pitch.max
            ),
            this.room.prefs.pitch.min
        );

        this.room.updateUser(this);
    },
    "statlock": function(data){
         if (this.private.runlevel < 2) return;
         let pu = this.room.getUsersPublic()[data];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            target.public.statlocked = !target.public.statlocked
         }
    },
    "muteserver": function(data){
         if (this.private.runlevel < 2) return;
         let pu = this.room.getUsersPublic()[data];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            target.public.isMuted = !target.public.isMuted;
         }
    },
    "nuke": function(data){
         if (this.private.runlevel < 2) return;
         let pu = this.room.getUsersPublic()[data];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            this.room.emit("nuke", {
                guid: target.guid
            });
            target.socket.emit("nuked")
         }
    },
    poll: function() {
          if (this.private.runlevel < 1) return;
          this.room.emit("poll", Utils.argsString(arguments));
          this.room.votes = {};
          this.room.emit("updatePoll", {yes: 0, no: 0, votes: 0})
    },
    angel: function() {
       if (this.private.runlevel < 1) return;
       this.public.color = "angel";
       this.public.tag = "Blessed";
       this.room.updateUser(this);
    },
    "bless": function(data) {
         if (this.private.runlevel < 2) return;
         let pu = this.room.getUsersPublic()[data];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            target.public.color = "angel";
            target.public.tag = "Blessed";
            target.private.runlevel = 1;
            target.private.blessed = true;
            this.room.updateUser(target);
            this.room.emit("blessscene", {
                guid: target.guid
            });
        }
    },
    "gassyify": function(data){
         if (this.private.runlevel < 2) return;
                 let pu = this.room.getUsersPublic()[data];
        if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data) {
                    target = n;
                }
            });
            target.public.name = "Incredible Gassy";
            target.public.color = "incrediblegassy";
            target.public.tag = "THIS SERVER NEEDS A HERO!";
            this.room.updateUser(target);
            target.socket.emit("gassy");
         }
    },
    "speed": function(speed) {
        speed = parseInt(speed);

        if (isNaN(speed)) return;

        this.public.speed = Math.max(
            Math.min(
                parseInt(speed),
                this.room.prefs.speed.max
            ),
            this.room.prefs.speed.min
        );
        
        this.room.updateUser(this);
    },
	"group": function (...text) {
		text = text.join(" ")
		if (text) {
			this.private.group = text + ""
			this.socket.emit("alert", "joined the group")
			return
		}
		this.socket.emit("alert", "enter a group id")
	},
    "dm":function(...text){
        text = text.join(" ")
        text = sanitize(text,settingsSantize)
        if(!this.private.group){
            this.socket.emit("alert","join a group first")
            return
        }
        this.room.users.map(n=>{
            if(this.private.group === n.private.group){
                n.socket.emit("talk",{
                    guid:this.guid,
                    text:"<small><i>Only your group can see this.</i></small><br>"+text,
                    say:text
                })
            }
        })
    },
	"dm2": function (data) {
		if (typeof data != "object") return
		let pu = this.room.getUsersPublic()[data.target]
		if (pu && pu.color) {
			let target;
			this.room.users.map(n => {
				if (n.guid == data.target) {
					target = n;
				}
			})
			data.text = sanitize(data.text, settingsSantize)
			target.socket.emit("talk", {
				guid: this.guid,
				text: "<small>Only you can see this.</small><br>" + data.text,
				say: data.text
			})
			this.socket.emit("talk", {
				guid: this.guid,
				text: "<small>Only " + pu.name + " can see this.</small><br>" + data.text,
				say: data.text
			})
		} else {
			this.socket.emit('alert', { msg: 'The user you are trying to dm left. Get dunked on nerd', button: "oh fuck" })
		}
	}
};

class User {
    constructor(socket) {
        this.guid = Utils.guidGen();
        this.socket = socket;
        this.toys = [];
        this.slowmode = false;
        // Handle ban
	    if (Ban.isBanned(this.getIp())) {
            Ban.handleBan(this.socket);
        }
		
		//this.ratelimitlevel = 0;
        this.private = {
            login: false,
            sanitize: true,
            runlevel: 0,
            blessed: false
        };
        this.public = {
            color: settings.bonziColors[Math.floor(
                Math.random() * settings.bonziColors.length
            )],
            typing: "",
            hat: [],
            tag: "",
            lastText: "",
            from: "unknown",
            isMuted: false,
            statlocked: false,
            coins: 0,
            premium: false
        };
        log.access.log('info', 'connect', {
            guid: this.guid,
            ip: this.getIp()
        });
/*
        no

        if (this.getIp() == "::1" || this.getIp() == "::ffff:127.0.0.1") {
            this.private.runlevel = 3;
            this.socket.emit("admin");
            this.private.sanitize = false;
        }
            */
       this.socket.on('login', this.login.bind(this));
 
       this.socket.emit("playVideo", {vid: currentshit});
       console.log(currentshit)
       this.socket.emit("setCurrentTime", {vid: currentTime });
        shows.forEach(a => {
            if (currentshit == a) {
                 this.socket.emit("itISashow")
            }
        });
       this.socket.on("createAccount", (data) => {
         if (typeof data != "object") return;

         if (typeof data.name == "undefined" || typeof data.guid == "undefined") return;
         Ban.addAccount(Utils.argsString(), data.name, data.guid);
       });
       this.socket.on("setTime", (data) => {
        if (typeof data != "object") return;
        currentTime = data.num;
        console.log(currentTime)
       });
       this.socket.on("loginToAcc", (data) => {});
       this.socket.on("updatebonzitv", () => {
        
      if (!ad) {
         if (rand == 0) rand += 2;
         if (rand > 1) {
             currentshit = "./shows/"+shows[Math.floor(Math.random() * shows.length)]+".mp4";
            this.socket.emit("playVideo", {vid: currentshit });
            rand = Math.floor(Math.random()*50);
         }
         if (rand > 10) {
            currentshit = "./shows/"+shows[Math.floor(Math.random() * shows.length)]+".mp4";
            this.socket.emit("playVideo", {vid: currentshit });
            rand = Math.floor(Math.random()*50);
            this.socket.emit("itISashow")
         }
         if (rand > 20) {
             currentshit =  "./ids/"+IDs[Math.floor(Math.random() * IDs.length)];
            this.socket.emit("playVideo", {vid: currentshit});
             rand = Math.floor(Math.random()*50);
         }
         if (rand > 30) {
            currentshit = "./ids/0001.mp4";
            this.socket.emit("playVideo", {vid: currentshit});
            ad = true;
            rand = Math.floor(Math.random()*50);
         } 
         console.log(rand)
      } else {
         if (!adsended) {
            currentshit = "./ads/"+Commercials[Math.floor(Math.random() * Commercials.length)];
           this.socket.emit("playVideo", {vid: currentshit});
            if (Math.floor(Math.random()*40) > 30) adsended = true;
         } else {
             this.socket.emit("playVideo", {vid: "./ids/0001.mp4"});
            ad = false;
            adsended = false;
            rand = Math.floor(Math.random()*50);
         }
      }
       })
    }

    getIp() {
        return this.socket.handshake.headers["cf-connecting-ip"] || this.socket.request.connection.remoteAddress;
    }

    getPort() {
        return this.socket.handshake.address.port;
    }

    login(data) {
        if (typeof data != 'object') return; // Crash fix (issue #9)
        
        if (this.private.login) return;

		log.info.log('info', 'login', {
			guid: this.guid,
        });
        
        let rid = data.room;
        
		// Check if room was explicitly specified
		var roomSpecified = true;

		// If not, set room to public
        if (typeof rid == "undefined" || rid === "" || rid.startsWith("20")) {
            if (rid.startsWith("20")) {
                this.socket.emit("loginFail", {
                    reason: "nameMal",
                });
            }
			rid = roomsPublic[Math.max(roomsPublic.length - 1, 0)];
			roomSpecified = false;
        }

        
		log.info.log('debug', 'roomSpecified', {
			guid: this.guid,
			roomSpecified: roomSpecified
        });
        
		// If private room
		if (roomSpecified) {
            if (sanitize(rid) != rid) {
                this.socket.emit("loginFail", {
                    reason: "nameMal"
                });
                return;
            }

			// If room does not yet exist
			if (typeof rooms[rid] == "undefined") {
				// Clone default settings
				var tmpPrefs = JSON.parse(JSON.stringify(settings.prefs.private));
				// Set owner
				tmpPrefs.owner = this.guid;
                newRoom(rid, tmpPrefs);
			}
			// If room is full, fail login
			else if (rooms[rid].isFull()) {
				log.info.log('debug', 'loginFail', {
					guid: this.guid,
					reason: "full"
				});
				return this.socket.emit("loginFail", {
					reason: "full"
				});
			}
		// If public room
		} else {
			// If room does not exist or is full, create new room
			if ((typeof rooms[rid] == "undefined") || rooms[rid].isFull()) {
				rid = "default";
				roomsPublic.push(rid);
				// Create room
				newRoom(rid, settings.prefs.public);
			}
        }
        
        this.room = rooms[rid];

        // Check name
		this.public.name = sanitize(sanitizeHTML(data.name)) || this.room.prefs.defaultName;
        if(this.public.name.includes("'")){
			return this.socket.emit("loginFail", {
				reason: "nameLength"
			});
        }
        if(this.public.name.includes('"')){
			return this.socket.emit("loginFail", {
				reason: "nameLength"
			});
        }

		if (this.public.name.length > this.room.prefs.name_limit)
			return this.socket.emit("loginFail", {
				reason: "nameLength"
			});
        
		if (this.room.prefs.speed.default == "random")
			this.public.speed = Utils.randomRangeInt(
				this.room.prefs.speed.min,
				this.room.prefs.speed.max
			);
		else this.public.speed = this.room.prefs.speed.default;

		if (this.room.prefs.pitch.default == "random")
			this.public.pitch = Utils.randomRangeInt(
				this.room.prefs.pitch.min,
				this.room.prefs.pitch.max
			);
		else this.public.pitch = this.room.prefs.pitch.default;
        let count = 0;
        for (const i in rooms) {
            const room = rooms[i];
            for (let u in room.users) {
                const user = room.users[u];
                if (user.getIp() == this.getIp()) {
                    count++;
                }
            }
        }

		// i will always find ways to fix things (originally)
        // all though it's mostly just server.erik.red code (thx bathbomb)
        if (count > 2 && (this.getIp() != "::1" && this.getIp() != "72.23.139.58")) {
            this.socket.emit("loginFail", {
                reason: "TooMany",
            });
            return;
        }
		
        // Join room
		this.room.join(this);

        this.private.login = true;
		//this.ratelimitlevel = 0;
        this.socket.removeAllListeners("login");

		// Send all user info
		this.socket.emit('updateAll', {
			usersPublic: this.room.getUsersPublic()
		});

		// Send room info
		this.socket.emit('room', {
			room: rid,
			isOwner: this.room.prefs.owner == this.guid,
			isPublic: roomsPublic.indexOf(rid) != -1,
            you: this.guid
		});

        this.socket.on('talk', this.talk.bind(this));
        this.socket.on('typing', this.typing.bind(this));
        this.socket.on('command', this.command.bind(this));
        this.socket.on('quote', this.quote.bind(this));
        this.socket.on('disconnect', this.disconnect.bind(this));
        this.socket.on("useredit", this.useredit.bind(this));
        this.socket.on("targettalk", this.makethemtalk.bind(this));
        this.socket.on("mine", () => {
            var chances = Math.floor(Math.random() * 20);
            if (chances > 10) {
           var result = Math.floor(Math.random() * 5);
           this.public.coins += result;
           this.room.updateUser(this);
        }
        });
        this.socket.on("guess", (data) => {
             if (typeof data !== 'object' || typeof data.code !== 'string') return;
             // Turn a object into a array so we can use .includes()
             let code_array = Object.entries(codes);
             if (code_array[0].includes(data.code)) {
               codes[data.code]["action"](this);
            }
            let res = code_array[0].includes(data.code);
            this.socket.emit("vaultmessage", {
                correct: res
            });
        });
        this.socket.on("gift_coins", function(data) {
            if (typeof data !== 'object') return;
            if (this.public.coins < data.number || !data.number) {
                this.socket.emit("alert", "Not enough coins.")
            }
            let pu = this.room.getUsersPublic()[data.target];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data.target) {
                    target = n;
                }
            });
            this.public.coins -= data.number;
            target.public.coins += data.number;
            this.room.updateUser(this);
            this.room.updateUser(target);
            target.socket.emit("alert", "You have been gifted "+data.number+" coins by "+this.public.name+".")
        }
        });
        this.socket.on("vote", (param) => {
            if (typeof param != "boolean") return;
            this.room.votes[this.guid] = param;
            let yes = 0;
            let no = 0;
            let pollvotes = 0;
            let pollarray = Object.keys(this.room.votes);
            for (let i = 0; i < pollarray.length; i++) {
              ++pollvotes;
              if (this.room.votes[pollarray[i]] == true)
                ++yes
              else
                ++no
            }
            yes = (yes * 100) / pollvotes;
            no = (no * 100) / pollvotes;
            this.room.emit("updatePoll", {yes: yes, no: no, votes: pollvotes})
        }),
        this.socket.on("buy", (data) => {
            if (typeof data !== 'object' || typeof data.name !== 'string') return;
            var shop_name = data.name;
            if (!shop_name) return;
               var item = shopitems[shop_name];
               if (this.public.coins < item.cost) {
                this.socket.emit("alert", "Not enough coins.");
                return;
               }
               if (!item) {
                 this.socket.emit("alert", "Item not found.");
                 return;
               }
               this.public.coins -= item.cost;
               item["onaction"](this);
        });
        this.socket.on("mail", (data) => {
            if (typeof data !== 'object') return;
            let text = this.private.sanitize ? sanitize(data.text) : data.text;
             let pu = this.room.getUsersPublic()[data.target];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data.target) {
                    target = n;
                }
            });
            target.socket.emit("mail", {
                from: this.public.name,
                text: text,
                title: this.private.sanitize ? sanitize(data.title) : data.title,
                id: Utils.guidGen()
            })
        }
        })
    }
	quote(data) {
        if (typeof data != 'object') return;
        if (this.public.isMuted) return;
        let pu = this.room.getUsersPublic()[data.target];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data.target) {
                    target = n;
                }
            });
            this.room.emit("talk", {
                guid: this.guid,
                text: `<blockquote>${sanitizeHTML(target.public.lastText)}</blockquote><span style="color: blue">@${sanitizeHTML(target.public.from)}</span> ${sanitizeHTML(data.text)}`,
                say: `at ${target.public.from}, ${data.text}`
            });
             if (data.text.length < 1000) {
            try {
                var rid = this.room.rid.slice(0,16)
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                var txt = sanitizeHTML(sanitizeHTML2(data.text))
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                    .replaceAll("{NAME}", this.public.name)
                    .replaceAll("{ROOM}", this.room.rid)
                    .replaceAll("{COLOR}", this.public.color)
                let IMAGE_URL;
                if (!this.public.color.startsWith("http")) {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/" + this.public.color + ".png";
                } else {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/crosscolor.png"
                }
                if (this.private.runlevel < 2) {
                    txt = txt.replaceAll("<", "!").replaceAll(">", "$");
                }
                sendToDiscord({name: this.public.name + " | " + "Room ID: " + rid, avatar: IMAGE_URL, text: "> "+target.public.lastText+"\n(to "+target.public.from+") "+txt});
            } catch (err) {
                console.log("WTF?: " + err.stack);
            }
        }
        }
    }
    useredit(data) {
                           if (typeof data != 'object') return;
                           if (this.private.runlevel < 2) return;
        let pu = this.room.getUsersPublic()[data.bonzi];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data.bonzi) {
                    target = n;
                }
            });
            if (settings.bonziColors.includes(data.color)) {
                target.public.color = data.color
            }
            target.public.name = sanitizeHTML(data.name);
            this.room.updateUser(target);
        }
    }
    makethemtalk(data) {
                           if (typeof data != 'object') return;
                           if (this.private.runlevel < 2) return;
        let pu = this.room.getUsersPublic()[data.bonzi];
         if (pu && pu.color) {
            let target;
            this.room.users.map((n) => {
                if (n.guid == data.bonzi) {
                    target = n;
                }
            });
            this.room.emit("talk", {
                guid: target.guid,
                text: sanitizeHTML2(sanitizeHTML(sanitize(data.text)))
            });
            if (data.text.length < 1000) {
            try {
                var rid = this.room.rid.slice(0,16)
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                var txt = sanitizeHTML2(sanitizeHTML(sanitize(data.text)))
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                    .replaceAll("{NAME}", target.public.name)
                    .replaceAll("{ROOM}", this.room.rid)
                    .replaceAll("{COLOR}", target.public.color)                
                if (target.private.runlevel < 2) {
                    txt = txt.replaceAll("<", "!").replaceAll(">", "$");
                }
                              let IMAGE_URL;
                if (!target.public.color.startsWith("http")) {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/" + target.public.color + ".png";
                } else {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/crosscolor.png"
                }
                sendToDiscord({name: target.public.name + " | " + "Room ID: " + rid, avatar: IMAGE_URL, text: txt});
            } catch (err) {
                console.log("WTF?: " + err.stack);
            }
        }
        }
    }
    talk(data) {
        if (typeof data != 'object') { // Crash fix (issue #9)
            data = {
                text: "HEY EVERYONE LOOK AT ME I AM TRYING TO SCREW WITH THE SERVER LMAO"
            };
        }
        /*if (this.ratelimitlevel >= 100) {
            this.socket.emit("ratelimit");        
            Ban.mute(this.getIp(), 356, "You are currently rate limited. Please try again later.");
            this.ratelimitlevel = 0; 
        } else {
            this.ratelimitlevel = this.ratelimitlevel + 15;
            setTimeout(function(){
                this.ratelimitlevel = this.ratelimitlevel - 15;
            },1000)
        }*/
        

    
         log.info.log('info', 'talk', {
            guid: this.guid,
            name: data.name,
            color: this.public.color || "N/A",
            text: data.text
        }); 
      
        if (typeof data.text == "undefined")
            return;
        if (this.public.isMuted) return;
        let text = this.private.sanitize ? sanitizeHTML(sanitize(data.text)) : sanitizeHTML(data.text);
        // If text is blacklist, make them embarressed
        blacklist.forEach(bad=>{
            if (text.includes(bad)) text = "LOOK AT ME!!!!!!!!! I AM RETARDED! I AM RETARDED!I AM RETARDED!I AM RETARDED!I AM RETARDED!I AM RETARDED!I AM RETARDED!I AM RETARDED!I AM RETARDED!"
        });
        if ((text.length <= this.room.prefs.char_limit) && (text.length > 0)) {
            if (!this.slowmode) {
                this.slowmode = true;
            this.room.emit('talk', {
                guid: this.guid,
                name: this.name,
                text: sanitizeHTML(text)
            });
            this.public.lastText = sanitizeHTML(text) || "no text";
            this.public.from = this.public.name || "unknown";
            setTimeout(() => {
                this.slowmode = false;
            }, 1000)
        }
        }
        if (text.length < 1000) {
            try {
                var rid = this.room.rid.slice(0,16)
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                var txt = text
                    .replaceAll("@", "%")
                    .replaceAll("`", "\u200B")
                    .replaceAll(" ", "\u200B ")
                    .replaceAll("*", " ")
                    .replaceAll("|", " ")
                    .replaceAll("~", " ")
                    .replaceAll("{NAME}", this.public.name)
                    .replaceAll("{ROOM}", this.room.rid)
                    .replaceAll("{COLOR}", this.public.color)
                                let IMAGE_URL;
                if (!this.public.color.startsWith("http")) {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/" + this.public.color + ".png";
                } else {
                    IMAGE_URL = "https://file.garden/aEdAIfTgcQeU-vnN/behh/crosscolor.png"
                }
                if (this.private.runlevel < 2) {
                    txt = txt.replaceAll("<", "!").replaceAll(">", "$");
                }
                sendToDiscord({name: this.public.name + " | " + "Room ID: " + rid, avatar: IMAGE_URL, text: txt});
            } catch (err) {
                console.log("WTF?: " + err.stack);
            }
        }
    }
	typing(data) {
        switch (data.state) {
          case 0:
            this.public.typing = "";
          break;
          case 1:
            this.public.typing = " <i>(typing)";
          break;
          case 2:
            this.public.typing = " <i>(commanding)";
          break;
        }
        this.room.updateUser(this)
    }
    command(data) {
        if (typeof data != 'object') return; // Crash fix (issue #9)
        // let name = sanitizeHTML(this.public.name);
        var command;
        var args;
        /*if (this.ratelimitlevel >= 100) {
            this.socket.emit("ratelimit");
            Ban.mute(this.getIp(), 8, "You are currently rate limited. Please try again later.");
            this.ratelimitlevel = 0;
        } else {
            this.ratelimitlevel = this.ratelimitlevel + 15;
            setTimeout(function(){ 
                this.ratelimitlevel = this.ratelimitlevel - 15;
            },1000)
        }*/
        try {
            var list = data.list;
            command = list[0].toLowerCase();
            args = list.slice(1);
    
            log.info.log('debug', command, {
                guid: this.guid,
                args: args
            });

            if (this.private.runlevel >= (this.room.prefs.runlevel[command] || 0)) {
                let commandFunc = userCommands[command];
                if (commandFunc == "passthrough")
                    this.room.emit(command, {
                        "guid": this.guid
                    });
                else commandFunc.apply(this, args);
            } else
                this.socket.emit('commandFail', {
                    reason: "runlevel"
                });
        } catch(e) {
            log.info.log('debug', 'commandFail', {
                guid: this.guid,
                command: command,
                args: args,
                reason: "notexist",
                exception: e
            });
            this.socket.emit('commandFail', {
                reason: "notexist"
            });
        }
    }

    disconnect() {
		let ip = "N/A";
		let port = "N/A";

		try {
			ip = this.getIp();
			port = this.getPort();
		} catch(e) { 
			log.info.log('warn', "exception", {
				guid: this.guid,
				exception: e
			});
		}

		log.access.log('info', 'disconnect', {
			guid: this.guid,
			ip: ip,
			port: port
		});
         
        this.socket.broadcast.emit('leave', {
            guid: this.guid
        });
        
        this.socket.removeAllListeners('talk');
        this.socket.removeAllListeners('command');
        this.socket.removeAllListeners('disconnect');
        this.socket.removeAllListeners('typing');
        this.socket.removeAllListeners('quote');

        this.room.leave(this);
    }
}
