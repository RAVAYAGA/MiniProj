package com.MyProject.ExpenseTracker.Service;

import java.util.List;
import java.util.Optional;

import com.MyProject.ExpenseTracker.Entity.Expense;

public interface ExpenseService {

    List<Expense> getAllExpenses();
    
    Optional<Expense> getExpenseById(Long id);
    
    Double getMonthlyExpense(int month);
    
    Expense createExpense(Expense expense);
    
    void deleteExpense(Long id);
    
    List<Object[]> getCategoryExpense();
    
    Double getTotalExpense();
    
    Expense updateExpense(Long id, Expense expense);
}
