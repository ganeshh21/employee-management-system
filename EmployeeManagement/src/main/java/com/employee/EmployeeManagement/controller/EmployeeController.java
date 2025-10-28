package com.employee.EmployeeManagement.controller;

import com.employee.EmployeeManagement.entity.Employee;
import com.employee.EmployeeManagement.service.EmployeeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {
    private EmployeeService employeeService;
    public EmployeeController(EmployeeService employeeService){
        this.employeeService = employeeService;
    }
    @GetMapping
    public List<Employee> getAllEmployee(){
        return employeeService.getAllEmployee();
    }
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id){
        return employeeService.getEmployeeById(id).orElseThrow();
    }
    @PostMapping
    public Employee addEmployee(@RequestBody Employee employee){
        return employeeService.addEmployee(employee);
    }
     @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable  Long id ,@RequestBody Employee employeeDetails){
        return employeeService.updateEmployee(id,employeeDetails);

    }
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable  Long id){
        employeeService.deleteEmployee(id);
    }

}
