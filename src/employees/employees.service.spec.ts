import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Repository } from 'typeorm';

describe('EmployeesService', () => {
  let service: EmployeesService;
  let repository: Repository<Employee>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmployeesService,
        {
          provide: getRepositoryToken(Employee),
          useValue: {
            find: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();
    service = module.get<EmployeesService>(EmployeesService);
    repository = module.get<Repository<Employee>>(getRepositoryToken(Employee));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should use the repository to create and save a new employee', async () => {
      const createEmployeeDto: CreateEmployeeDto = {
        email: 'john@example.com',
        firstname: 'John',
        lastname: 'Doe',
      };

      const newEmployeeEntity = {
        ...createEmployeeDto,
      } as Employee; // The object before it's saved (no id)

      const savedEmployee = {
        id: 1,
        ...createEmployeeDto,
      };

      jest.spyOn(repository, 'create').mockReturnValue(newEmployeeEntity);
      jest.spyOn(repository, 'save').mockResolvedValue(savedEmployee);

      const result = await service.create(createEmployeeDto);

      expect(repository.create).toHaveBeenCalledWith(createEmployeeDto);
      expect(repository.save).toHaveBeenCalledWith(newEmployeeEntity);
      expect(result).toEqual(savedEmployee);
    });
  });

  describe('findAll', () => {
    it('should return an array of employees', async () => {
      const mockEmployees: Employee[] = [
        {
          id: 1,
          email: 'test@test.com',
          firstname: 'Test',
          lastname: 'User',
        },
      ];
      // Mock the repository's find method to return our mock data
      jest.spyOn(repository, 'find').mockResolvedValue(mockEmployees);

      // Call the service method
      const result = await service.findAll();

      // Assertions
      expect(result).toEqual(mockEmployees);
      expect(repository.find).toHaveBeenCalled();
    });
  });
});
