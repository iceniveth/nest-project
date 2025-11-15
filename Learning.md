# Create employees REST API with TDD

```bash
nest generate resource employees
```

## Create DTO

This will be used as the request body for the POST.

`src\employees\dto\create-employee.dto.ts`

## Create test for service

`src\employees\employees.service.spec.ts`

Then run the test, it should fail because there is no implementation yet.

## Imepement the service

`src\employees\employees.service.ts`

Run the test, it should pass.

## Create test for the controller

`src\employees\employees.controller.spec.ts`

Run the test, it should fail

## Create the controller implementation

`src\employees\employees.controller.ts`

Run the test, and it should pass
