const firstNames = [
  'Ali', 'Sara', 'Omar', 'Fatima', 'Ahmed', 'Zara', 'Hassan', 'Nadia',
  'Bilal', 'Ayesha', 'Usman', 'Hira', 'Kamran', 'Sana', 'Tariq', 'Amna',
  'Imran', 'Rabia', 'Faisal', 'Maryam', 'Shahid', 'Noor', 'Asad', 'Lubna',
  'Hamza', 'Sidra', 'Zain', 'Maham', 'Rehan', 'Sumbal',
];

const lastNames = [
  'Khan', 'Ahmed', 'Ali', 'Malik', 'Hussain', 'Sheikh', 'Qureshi', 'Chaudhry',
  'Siddiqui', 'Baig', 'Mirza', 'Hashmi', 'Ansari', 'Farooqi', 'Abbasi',
  'Butt', 'Rana', 'Javed', 'Iqbal', 'Niazi', 'Raza', 'Shah', 'Nawaz', 'Riaz',
];

const departments = [
  'Engineering', 'Marketing', 'Sales', 'HR', 'Finance',
  'Operations', 'Design', 'Legal',
];

const positions = {
  Engineering: ['Junior Developer', 'Senior Developer', 'Tech Lead', 'Software Architect'],
  Marketing:   ['Marketing Executive', 'Marketing Manager', 'Brand Strategist', 'Content Writer'],
  Sales:       ['Sales Executive', 'Sales Manager', 'Account Manager', 'Business Developer'],
  HR:          ['HR Executive', 'HR Manager', 'Recruiter', 'Training Coordinator'],
  Finance:     ['Accountant', 'Finance Analyst', 'Finance Manager', 'Auditor'],
  Operations:  ['Operations Executive', 'Operations Manager', 'Logistics Coordinator', 'Supply Chain Analyst'],
  Design:      ['UI Designer', 'UX Designer', 'Graphic Designer', 'Creative Director'],
  Legal:       ['Legal Advisor', 'Compliance Officer', 'Contract Specialist', 'Corporate Counsel'],
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateEmployees(count = 1000) {
  const employees = [];

  for (let i = 1; i <= count; i++) {
    const department = pick(departments);
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);

    employees.push({
      id: i,
      name: `${firstName} ${lastName}`,
      department,
      position: pick(positions[department]),
      salary: randomInt(35000, 150000),
      age: randomInt(22, 60),
      yearsAtCompany: randomInt(0, 20),
      rating: parseFloat((Math.random() * 4 + 1).toFixed(1)),
    });
  }

  return employees;
}

export { departments };
export default generateEmployees;
