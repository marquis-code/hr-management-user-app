import type { CsvColumn } from '@/composables/core/useCsvManager'

export const employeeColumns: CsvColumn[] = [
  { key: 'firstName', label: 'First Name', required: true, type: 'string', example: 'John' },
  { key: 'lastName', label: 'Last Name', required: true, type: 'string', example: 'Doe' },
  { key: 'middleName', label: 'Middle Name', type: 'string', example: 'James' },
  { key: 'workEmail', label: 'Work Email', type: 'email', example: 'john@company.com' },
  { key: 'personalEmail', label: 'Personal Email', type: 'email', example: 'john@gmail.com' },
  { key: 'phone', label: 'Phone', type: 'string', example: '+2348012345678' },
  { key: 'gender', label: 'Gender', type: 'enum', enumValues: ['MALE', 'FEMALE', 'OTHER'], example: 'MALE' },
  { key: 'dateOfBirth', label: 'Date of Birth', type: 'date', example: '1990-05-15' },
  { key: 'nationality', label: 'Nationality', type: 'string', example: 'Nigerian' },
  { key: 'jobTitle', label: 'Job Title', type: 'string', example: 'Software Engineer' },
  { key: 'employmentType', label: 'Employment Type', type: 'enum', enumValues: ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN'], example: 'FULL_TIME' },
  { key: 'employmentStatus', label: 'Employment Status', type: 'enum', enumValues: ['ACTIVE', 'ON_LEAVE', 'SUSPENDED', 'TERMINATED', 'RESIGNED'], example: 'ACTIVE' },
  { key: 'hireDate', label: 'Hire Date', type: 'date', example: '2024-01-15' },
  { key: 'gradeLevel', label: 'Grade Level', type: 'string', example: 'L3' },
]

export const departmentColumns: CsvColumn[] = [
  { key: 'name', label: 'Department Name', required: true, type: 'string', example: 'Engineering' },
  { key: 'code', label: 'Department Code', required: true, type: 'string', example: 'ENG' },
  { key: 'description', label: 'Description', type: 'string', example: 'Software Engineering Department' },
]

export const positionColumns: CsvColumn[] = [
  { key: 'title', label: 'Position Title', required: true, type: 'string', example: 'Senior Developer' },
  { key: 'code', label: 'Position Code', required: true, type: 'string', example: 'SD-01' },
  { key: 'gradeLevel', label: 'Grade Level', type: 'string', example: 'L4' },
  { key: 'minSalary', label: 'Min Salary', type: 'number', example: '300000' },
  { key: 'maxSalary', label: 'Max Salary', type: 'number', example: '600000' },
  { key: 'description', label: 'Description', type: 'string', example: 'Senior software development role' },
]

export const leaveTypeColumns: CsvColumn[] = [
  { key: 'name', label: 'Leave Type', required: true, type: 'string', example: 'Annual Leave' },
  { key: 'code', label: 'Code', required: true, type: 'string', example: 'AL' },
  { key: 'maxDaysPerYear', label: 'Max Days Per Year', required: true, type: 'number', example: '21' },
  { key: 'carryOverAllowed', label: 'Carry Over Allowed', type: 'enum', enumValues: ['true', 'false'], example: 'false' },
  { key: 'isPaid', label: 'Is Paid', type: 'enum', enumValues: ['true', 'false'], example: 'true' },
  { key: 'requiresDocument', label: 'Requires Document', type: 'enum', enumValues: ['true', 'false'], example: 'false' },
  { key: 'minNoticeDays', label: 'Min Notice Days', type: 'number', example: '3' },
]

export const salaryGradeColumns: CsvColumn[] = [
  { key: 'level', label: 'Grade Level', required: true, type: 'string', example: 'L1' },
  { key: 'minSalary', label: 'Min Salary', required: true, type: 'number', example: '50000' },
  { key: 'maxSalary', label: 'Max Salary', required: true, type: 'number', example: '150000' },
  { key: 'currency', label: 'Currency', type: 'string', example: 'NGN' },
]

export const taxBracketColumns: CsvColumn[] = [
  { key: 'year', label: 'Year', required: true, type: 'number', example: '2024' },
  { key: 'fromAmount', label: 'From Amount', required: true, type: 'number', example: '0' },
  { key: 'toAmount', label: 'To Amount', required: true, type: 'number', example: '300000' },
  { key: 'rate', label: 'Tax Rate (%)', required: true, type: 'number', example: '7' },
  { key: 'country', label: 'Country', type: 'string', example: 'Nigeria' },
]
