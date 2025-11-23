import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Employee } from './entities/employee.entity';

describe('EmployeesController', () => {
  let controller: EmployeesController;
  let service: EmployeesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeesController],
      providers: [
        {
          provide: EmployeesService,
          useValue: {
            create: jest.fn().mockResolvedValue(undefined), // Use mockResolvedValue
            findAll: jest.fn().mockResolvedValue(undefined), // Use mockResolvedValue
          },
        },
      ],
    }).compile();

    controller = module.get<EmployeesController>(EmployeesController);
    service = module.get<EmployeesService>(EmployeesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call the service create method and return the created employee', async () => {
      const createEmployeeDto: CreateEmployeeDto = {
        email: 'john@example.com',
        firstname: 'John',
        lastname: 'Doe',
      };

      const expectedEmployee = {
        id: 1,
        ...createEmployeeDto,
      };

      jest
        .spyOn(service, 'create')
        .mockResolvedValue(expectedEmployee as Employee);

      const result = await controller.create(createEmployeeDto);

      expect(result).toEqual(expectedEmployee);
      expect(service.create).toHaveBeenCalledWith(createEmployeeDto);
    });
  });

  describe('findAll', () => {
    it('should call the service findAll method and return the result', async () => {
      const expectedEmployees: Employee[] = [
        {
          id: 1,
          email: 'sample.@sample.com',
          firstname: 'sample',
          lastname: 'sample',
        },
      ];

      jest.spyOn(service, 'findAll').mockResolvedValue(expectedEmployees);

      const result = await controller.findAll();

      expect(result).toEqual(expectedEmployees);
      expect(service.findAll).toHaveBeenCalled();
    });
  });
});
