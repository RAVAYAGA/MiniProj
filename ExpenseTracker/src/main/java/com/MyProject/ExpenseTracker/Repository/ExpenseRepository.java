package com.MyProject.ExpenseTracker.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.MyProject.ExpenseTracker.Entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
	@Query("SELECT SUM(e.amount) FROM Expense e WHERE MONTH(e.date) = :month")
	Double getMonthlyExpense(@Param("month") int month);

	@Query("SELECT e.category, SUM(e.amount) FROM Expense e GROUP BY e.category")
	List<Object[]> getCategoryExpense();
}
