import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';

export class Employee {
  id: number;
  email: string;
  firstname: string;
  lastname: string;
}

@Injectable()
export class EmployeesService {
  private readonly employees: Employee[] = [];
  private lastId = 0;

  create(createEmployeeDto: CreateEmployeeDto): Employee {
    const newEmployee: Employee = {
      id: ++this.lastId,
      ...createEmployeeDto,
    };

    this.employees.push(newEmployee);

    return newEmployee;
  }

  findAll(): Employee[] {
    return this.employees;
  }
}
