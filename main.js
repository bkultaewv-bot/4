// const arr = [
//     {
//         username: "Abdukarim",
//         phone: 990797374
//     },
//     {
//         username: "Abdukarim",
//         phone: 990797374
//     },
//     {
//         username: "Abdukarim",
//         phone: 990797374
//     },
// ];

const users = `[
    {
        "id": 12,
        "avatar": "",
        "first_name": "Bob",
        "last_name": "Bobov",
        "money": 19999,
        "direction": "Backend Developer",
        "skills": ["Python", "SQL", "Fast api"],
        "is_worked": false
    },
    {
        "id": 34,
        "avatar": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ryan_Gosling_by_Gage_Skidmore.jpg/330px-Ryan_Gosling_by_Gage_Skidmore.jpg",
        "first_name": "Rayan",
        "last_name": "Golsing",
        "money": 21000,
        "direction": "Frontend Developer",
        "skills": ["HTML", "CSS", "JavaScript"],
        "is_worked": true
    }
]`;

// console.log(JSON.parse(users));
// console.log(JSON.stringify(arr));

const renderUsers = (users = []) => {
    const container = document.querySelector("#container");

    const usersList = users.forEach((user) => {
        const { first_name, last_name, money, direction, skills, is_worked } = user;
        const box = document.createElement("div");
        box.className = "box",
        
        box.innerHTML = `
            <div class="row">
                <img 
                    src="${user.avatar}" 
                    alt="${first_name}-${last_name}"
                />
                <h2>${first_name} ${last_name}</h2>
            </div>
            <p><strong>Должность: </strong>${direction}</p>
            <p><strong>Оклад: </strong>${money.toLocaleString()} сом</p>
                <span class="skills">
                    <strong>Навыки: </strong>
                    ${skills.map(skill => skill.innerHTML = `<b>${skill}</b>`).join(' ')}
                </span>
            <span>${is_worked ? 'Не ищет работу' : 'В поиске работы'}</span>
        `;
        container.append(box);
    });
};

renderUsers(JSON.parse(users));
