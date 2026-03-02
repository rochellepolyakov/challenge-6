class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `Employee: ${this.name} | Department: ${this.department}`;
  }
}
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  describe() {
    return `${super.describe()} | Role: Manager | Team Size: ${this.teamSize}`;
  }
}
class Company {
  constructor() {
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    this.employees.forEach(employee => {
      console.log(employee.describe());
    });
  }
}
// Employees
const employee1 = new Employee("Rochelle Polyakov", "Lawyer");
const employee2 = new Employee("Austin Palmer", "General Contractor");

// Managers
const manager1 = new Manager("David Thompson", "Technology", 7);
const manager2 = new Manager("Sophia Martinez", "Marketing", 3);

const company = new Company();

company.addEmployee(employee1);
company.addEmployee(employee2);
company.addEmployee(manager1);
company.addEmployee(manager2);

// Display all the employees
company.listEmployees(); 

