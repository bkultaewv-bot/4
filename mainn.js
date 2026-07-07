const users = `[
    {
        "id": 12,
        "avatar": "",
        "first_name": "Bob",
        "last_name": "Bobov",
        "birth_day": "2004-05-15",
        "money": 19999,
        "direction": "Backend Developer",
        "skills": ["Python", "SQL", "Fast API"],
        "is_worked": false
    },
    {
        "id": 34,
        "avatar": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ryan_Gosling_by_Gage_Skidmore.jpg/330px-Ryan_Gosling_by_Gage_Skidmore.jpg",
        "first_name": "Rayan",
        "last_name": "Gosling",
        "birth_day": "2008-08-18",
        "money": 21000,
        "direction": "Frontend Developer",
        "skills": ["HTML", "CSS", "JavaScript"],
        "is_worked": true
    },
    {
        "id": 56,
        "avatar": "",
        "first_name": "Anna",
        "last_name": "Smith",
        "birth_day": "2002-11-03",
        "money": 32000,
        "direction": "UI/UX Designer",
        "skills": ["Figma", "Photoshop", "Illustrator"],
        "is_worked": false
    },
    {
        "id": 78,
        "avatar": "",
        "first_name": "Alex",
        "last_name": "Johnson",
        "birth_day": "1999-02-20",
        "money": 45000,
        "direction": "Mobile Developer",
        "skills": ["Flutter", "Dart", "Firebase"],
        "is_worked": true
    }
]`;

const getAge = (birth_day) => {
    const today = new Date();
    const birth = new Date(birth_day);

    let age = today.getFullYear() - birth.getFullYear();

    const month = today.getMonth() - birth.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birth.getDate())
    ) {
        age--;
    }

    return age;
};

const renderUsers = (users = []) => {
    const container = document.querySelector("#container");

    users.forEach((user) => {

        const {
            first_name,
            last_name,
            birth_day,
            money,
            direction,
            skills,
            is_worked
        } = user;

        const box = document.createElement("div");
        box.className = "box";

        box.innerHTML = `
            <div class="row">
                <img
                    class="avatar"
                    src="${user.avatar || "https://via.placeholder.com/62"}"
                    alt="${first_name} ${last_name}"
                >

                <h2 class="title">
                    ${first_name} ${last_name}
                </h2>
            </div>

            <p class="direction">
                <strong>Должность:</strong> ${direction}
            </p>

            <p class="age">
                <strong>Возраст:</strong> ${getAge(birth_day)}
            </p>

            <p class="salary">
                <strong>Оклад:</strong> ${money.toLocaleString()} сом
            </p>

            <div class="skills">
                <strong>Навыки:</strong>
                ${skills.map(skill => `<b class="skill">${skill}</b>`).join(" ")}
            </div>

            <span class="status">
                ${is_worked ? "Не ищет работу" : "В поиске работы"}
            </span>
        `;

        container.append(box);
    });
};

renderUsers(JSON.parse(users));