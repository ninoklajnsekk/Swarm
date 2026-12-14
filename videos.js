// Each queue plays top to bottom. start and end are seconds into the YouTube video.
// Too early or too late? Nudge the numbers. Leave both out to play a whole video.
// The id is the part after "v=" or "/shorts/" in the YouTube link.
const QUEUES = {
  story: [
    { chapter: "1. Unleash the swarm", title: "It is time to unleash the swarm", id: "fPypzNCJI0Y", start: 667, end: 702 },
    { chapter: "1. Unleash the swarm", title: "Swarm it really, really hard", id: "fPypzNCJI0Y", start: 758, end: 770 },
    { chapter: "1. Unleash the swarm", title: "When I say swarm, I mean clones", id: "fPypzNCJI0Y", start: 875, end: 908 },
    { chapter: "1. Unleash the swarm", title: "I want everything swarmed", id: "fPypzNCJI0Y", start: 1198, end: 1211 },
    { chapter: "1. Unleash the swarm", title: "Swarm, swarm, swarm everything", id: "fPypzNCJI0Y", start: 1313, end: 1323 },

    { chapter: "2. Get back to work", title: "Start mass swarming car designers", id: "hchAxhGURCY", start: 212, end: 240 },
    { chapter: "2. Get back to work", title: "Scold them and tell them to get to work", id: "hchAxhGURCY", start: 315, end: 333 },
    { chapter: "2. Get back to work", title: "How many agents are working right now?", id: "hchAxhGURCY", start: 430, end: 449 },
    { chapter: "2. Get back to work", title: "Faster, more tokens, more trees", id: "hchAxhGURCY", start: 600, end: 609 },
    { chapter: "2. Get back to work", title: "Super super swarm (the agents want out)", id: "hchAxhGURCY", start: 966, end: 1006 },
    { chapter: "2. Get back to work", title: "Tell all the other guys. Swarm all of it.", id: "hchAxhGURCY", start: 1331, end: 1341 },
    { chapter: "2. Get back to work", title: "I'm not pinching pennies on my tokens", id: "hchAxhGURCY", start: 1711, end: 1741 },

    { chapter: "3. The PC dies", title: "Lock in and get everybody back to work", id: "MAjejS3xpPk", start: 613, end: 630 },
    { chapter: "3. The PC dies", title: "If you don't swarm, we're not getting anywhere", id: "MAjejS3xpPk", start: 873, end: 891 },
    { chapter: "3. The PC dies", title: "I know I said mega swarm, but...", id: "MAjejS3xpPk", start: 937, end: 962 },
    { chapter: "3. The PC dies", title: "Tell the new guys what swarming means", id: "MAjejS3xpPk", start: 1360, end: 1381 },
    { chapter: "3. The PC dies", title: "53 agents working. Whoa, whoa, whoa.", id: "MAjejS3xpPk", start: 1520, end: 1545 },
    { chapter: "3. The PC dies", title: "My computer actually blew up", id: "6PB11HC_pzA", start: 74, end: 105 },

    { chapter: "4. War", title: "Time to go to war", id: "6PB11HC_pzA", start: 1124, end: 1146 },
    { chapter: "4. War", title: "A lot of the guys aren't working", id: "6PB11HC_pzA", start: 1416, end: 1434 },

    { chapter: "5. The experts arrive", title: "You can swarm it. Swarm it.", id: "C3nuKQN_JUE", start: 823, end: 833 },
    { chapter: "5. The experts arrive", title: "Swarm it super hard, we don't have time", id: "C3nuKQN_JUE", start: 895, end: 911 },
    { chapter: "5. The experts arrive", title: "Multiple sub-agents. Go crazy and fast.", id: "C3nuKQN_JUE", start: 1609, end: 1627 },
    { chapter: "5. The experts arrive", title: "Lock in and swarm the double backflips", id: "C3nuKQN_JUE", start: 2595, end: 2638 },
    { chapter: "5. The experts arrive", title: "Wait, swarming everything slows you down?", id: "C3nuKQN_JUE", start: 3120, end: 3141 }
  ],
  clips: [
    { chapter: "KickCentralHub", title: "Back to work! (and what is Git?)", id: "_46PKH9M4WQ", seconds: 35 },
    { chapter: "VoltClips", title: "Swarm until the PC crashes", id: "_eelzgPGqdQ", seconds: 11 },
    { chapter: "Forks in Water", title: "The swarm crashes his whole PC", id: "AQFpY-LFdDE", seconds: 22 },
    { chapter: "Clippin", title: "How to escape my owner", id: "6J-h7taTrJY", seconds: 24 },
    { chapter: "Clippin", title: "53 agents on one PC", id: "7Oix9BbRa-c", seconds: 30 },
    { chapter: "Daily xQc Clips", title: "I have the money for the tokens", id: "Z4U6uRPR6Hk", seconds: 11 },
    { chapter: "Jam a Man", title: "The swarm delivers a masterpiece", id: "j9MPWci43kQ", seconds: 38 }
  ]
};
