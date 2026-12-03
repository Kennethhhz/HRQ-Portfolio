const members = [
    {
        name: "Syxtax[Error]",
        age: "22",
        role: "Exp lane",
        rank: "Mythic Glory",
        hero: "Barats",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=SyntaxErrror",
        description: "Welcome to the profile of Flashing, a member of HRQ Squad."
    },
    {
        name: "GENERAL☣️KAI",
        age: "24",
        role: "Gold Lane",
        rank: "Mythic Glory",
        hero: "Hanabi",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=KAI",
        description: "Welcome to the profile of GENERAL KAI, a member of HRQ Squad."
    },
    {
        name: "Flashing16",
        age: "22",
        role: "Jungler",
        rank: "Mythic Glory",
        hero: "Julian",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=Flashing16",
        description: "Welcome to the profile of Flashing16, a member of HRQ Squad."
    },
    {
        name: "Secrets.",
        age: "21",
        role: "Gold Lane",
        rank: "Mythic Honor",
        hero: "Obsidia",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=Secrets",
        description: "Welcome to the profile of Secrets, a member of HRQ Squad."
    },
    {
        name: "AVUN GAMER",
        age: "21",
        role: "Roam",
        rank: "Legend I",
        hero: "Johnson",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=AVUN",
        description: "Welcome to the profile of AVUN GAMER, a member of HRQ Squad."
    },
    {
        name: "රධ",
        age: "22",
        role: "Mid Lane",
        rank: "Mythic Glory",
        hero: "Angela",
        image: "https://placehold.co/300x300/10233f/38bdf8?text=H",
        description: "Welcome to the profile of රධ, a member of HRQ Squad."
    }
];

const memberId = new URLSearchParams(window.location.search).get("id");

if (memberId !== null && document.getElementById("memberName")) {
    const member = members[Number(memberId)];

    if (member) {
        document.getElementById("memberName").textContent = member.name;
        document.getElementById("memberAge").textContent = member.age;
        document.getElementById("memberRole").textContent = member.role;
        document.getElementById("memberRank").textContent = member.rank;
        document.getElementById("memberHero").textContent = member.hero;
        document.getElementById("memberDescription").textContent = member.description;
        document.getElementById("memberImage").src = member.image;
        document.getElementById("memberImage").alt = member.name;
    }
}
// HRQ FUN ZONE

function startQuiz() {
    const questions = [
        {
            question: "Apakah nama permainan MLBB?",
            answer: "Mobile Legends Bang Bang"
        },
        {
            question: "Apakah role yang biasanya berada di mid lane?",
            answer: "Mage"
        },
        {
            question: "Apakah nama mode permainan 5 lawan 5?",
            answer: "Classic"
        }
    ];

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        const answer = prompt(
            "Soalan " + (i + 1) + "/3\n\n" + questions[i].question
        );

        if (answer === null) {
            break;
        }

        if (answer.trim().toLowerCase() === questions[i].answer.toLowerCase()) {
            score++;
            alert("Betul! Good job!");
        } else {
            alert("Kurang tepat! Jawapan: " + questions[i].answer);
        }
    }

    document.getElementById("fun-result").textContent =
        "🏆 Quiz selesai! Markah anda: " + score + "/3";
}

function spinWheel() {
    const challenges = [
        "Main menggunakan hero Tank!",
        "Gunakan hero yang paling jarang dimainkan!",
        "Menang satu perlawanan Classic!",
        "Main tanpa mengeluh selama satu match!",
        "Pilih hero secara rawak!",
        "Cuba dapatkan MVP!",
        "Main bersama ahli HRQ yang lain!"
    ];

    const result = challenges[
        Math.floor(Math.random() * challenges.length)
    ];

    document.getElementById("fun-result").textContent =
        "🎡 Cabaran Spin: " + result;
}

function randomChallenge() {
    const challenges = [
        "Gunakan hero Fighter untuk satu match!",
        "Cuba hero baru yang belum pernah digunakan!",
        "Dapatkan sekurang-kurangnya 5 kills!",
        "Main satu match bersama squad!",
        "Gunakan hero Support!",
        "Cuba menang tanpa surrender!",
        "Pilih hero kegemaran ahli squad lain!"
    ];

    const result = challenges[
        Math.floor(Math.random() * challenges.length)
    ];

    document.getElementById("fun-result").textContent =
        "🎯 Cabaran anda: " + result;
}

function showLeaderboard() {
    document.getElementById("fun-result").innerHTML =
        "🏆 HRQ LEADERBOARD<br><br>" +
        "Leaderboard belum mempunyai rekod.<br>" +
        "Markah ahli boleh ditambah kemudian!";
}