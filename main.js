// main.js

import { initializeAuth, watchAuth } from "./auth.js";

import { initializeChat } from "./chat.js";

import { loadMembers, initializeMembers } from "./members.js";

import { loadGroups, initializeGroups } from "./groups.js";

import { initializeChannels } from "./channels.js";

import { initializeTyping, loadTyping } from "./typing.js";

import { loadMessages } from "./chat.js";


/* start */

initializeAuth();

initializeChat();

initializeMembers();

initializeGroups();

initializeChannels();

initializeTyping();


/* auth */

watchAuth(()=>{

    loadMessages();

    loadMembers();

    loadGroups();

    loadTyping();

});