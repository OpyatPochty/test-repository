"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const EmployeeList = [
    {
        name: "Rina",
        age: 58,
        isActive: true,
        sallary: "70000",
    },
    {
        name: "Kathryn",
        age: 25,
        isActive: false,
        sallary: "130045",
    },
    {
        name: "Wilfred",
        age: 17,
        isActive: true,
        sallary: "100000",
    },
    {
        name: "Genna",
        age: 26,
        isActive: true,
        sallary: "122300",
    },
    {
        name: "Celle",
        age: 25,
        isActive: true,
        sallary: "120540",
    },
    {
        name: "Torre",
        age: 24,
        isActive: false,
        sallary: "210320",
    },
    {
        name: "Amerigo",
        age: 46,
        isActive: false,
        sallary: "210340",
    },
    {
        name: "Shayne",
        age: 11,
        isActive: true,
        sallary: "210400",
    },
    {
        name: "Darline",
        age: 32,
        isActive: false,
        sallary: "450000",
    },
    {
        name: "Rourke",
        age: 64,
        isActive: false,
        sallary: "1200000",
    },
];
const ActiveList = EmployeeList.filter((n) => n.isActive === true);
const newSallary = ActiveList.map(n => {
    if (n.age < 20) {
        return {
            ...n,
            sallary: (Number(n.sallary) + 50000).toString()
        };
    }
    else if (n.age < 30) {
        return {
            ...n,
            sallary: (Number(n.sallary) + 100000).toString()
        };
    }
    else if (n.age < 40) {
        return {
            ...n,
            sallary: (Number(n.sallary) + 150000).toString()
        };
    }
    else {
        return {
            ...n,
            sallary: (Number(n.sallary) + 200000).toString()
        };
    }
});
newSallary.sort((a, b) => a.age - b.age);
console.log(newSallary);
const MonthsList = [
    { title: "Январь",
        days: 26
    },
    { title: "Декабрь",
        days: 31
    },
    { title: "Август",
        days: 31
    },
    { title: "Июль",
        days: 31
    },
    { title: "Февраль",
        days: 28
    }
];
MonthsList.push({ title: "Сентябрь", days: 30 });
console.log(MonthsList);
//# sourceMappingURL=script.js.map