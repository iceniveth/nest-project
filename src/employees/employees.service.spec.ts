import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';

describe('EmployeesService', () => {
  let service: EmployeesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeesService],
    }).compile();

    service = module.get<EmployeesService>(EmployeesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and return an employee with an id', () => {
      const createEmployeeDto: CreateEmployeeDto = {
        email: 'john@example.com',

        firstname: 'John',
        lastname: 'Doe',
      };

      const expectedEmployee = {
        id: expect.any(Number),
        ...createEmployeeDto,
      };

      const newEmployee = service.create(createEmployeeDto);

      expect(newEmployee).toEqual(expectedEmployee);
    });
  });

  describe('findAll', () => {
    it('should return an array of employees', () => {
      const employee1 = {
        email: 'ken@example.com',
        firstname: 'Ken',
        lastname: 'Doe',
      };
      const employee2 = {
        email: 'john@example.com',
        firstname: 'John',
        lastname: 'Doe',
      };
      service.create(employee1);
      service.create(employee2);

      const employees = service.findAll();

      expect(employees).toBeInstanceOf(Array);
      expect(employees).toHaveLength(2);

      expect(employees[0]).toEqual(expect.objectContaining(employee1));
      expect(employees[1]).toEqual(expect.objectContaining(employee2));
    });
  });
});
