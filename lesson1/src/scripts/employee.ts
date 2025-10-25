interface PartType{
    tech: EmployeeType[];
    chemistry: EmployeeType[];
    manager: EmployeeType[];
}
type EmployeeType = {
    name: string;
    age: number;
    position: string;
}

export const employees: PartType = {
    tech: [
        {name: "Alice", age: 30, position: "Developer"},
        {name: "Bob", age: 25, position: "Designer"}
    ],
    chemistry: [
        {name: "Charlie", age: 35, position: "Chemist"},
        {name: "David", age: 28, position: "Lab Assistant"}
    ],
    manager: [
        {name: "Eve", age: 40, position: "Project Manager"},
        {name: "Frank", age: 45, position: "Operations Manager"}
    ]
};

