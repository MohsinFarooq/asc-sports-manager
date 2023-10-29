import { Component } from '@angular/core';
import { Expense, ExpenseEntry } from '../../../../models';
import { AdminService } from '../../../../admin.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-expense-entries',
  templateUrl: './expense-entries.component.html',
  styleUrls: ['./expense-entries.component.scss'],
})
export class ExpenseEntriesComponent {
  searchValue = '';
  visible = false;
  listOfExpenses: ExpenseEntry[] = [];
  listOfColumns = [
    {
      name: 'Quantity',
      sortOrder: null,
      sortDirections: ['ascend', 'descend', null],
      sortFn: (a: ExpenseEntry, b: ExpenseEntry) => a.quantity - b.quantity,
      listOfFilter: [],
      filterFn: null,
      filterMultiple: true,
    },
    {
      name: 'Price',
      sortOrder: null,
      sortDirections: ['ascend', 'descend', null],
      sortFn: (a: ExpenseEntry, b: ExpenseEntry) => a.price - b.price,
      listOfFilter: [],
      filterFn: null,
      filterMultiple: true,
    },
  ];
  listOfDisplayExpenses: ExpenseEntry[] = [];
  months: string[] = [];
  years: number[] = [];
  expenseForm: UntypedFormGroup;
  subscriptions = new Subscription();

  reset(): void {
    this.searchValue = '';
    this.search();
  }

  search(): void {
    this.visible = false;
    this.listOfDisplayExpenses = this.listOfExpenses.filter(
      (expense: ExpenseEntry) => expense.item.indexOf(this.searchValue) !== -1,
    );
  }

  fetchExpenses(
    month: string = this.expenseForm.controls['month'].value,
    year: number = this.expenseForm.controls['year'].value,
  ) {
    this.subscriptions.unsubscribe();
    this.subscriptions = this.service
      .getExpensesByMonth(month.toLowerCase(), year)
      .subscribe((data: ExpenseEntry[]) => {
        this.listOfExpenses = data;
        this.listOfDisplayExpenses = [...this.listOfExpenses];
      });
  }

  getCurrentMonth() {
    return new Date().toLocaleString('default', { month: 'long' });
  }

  getCurrentYear() {
    return new Date().getFullYear();
  }

  constructor(
    private formBuilder: UntypedFormBuilder,
    private service: AdminService,
  ) {
    this.service
      .getExpenses(this.getCurrentYear())
      .subscribe((data: Expense[]) => {
        this.months = data.map((expense: Expense) => expense.month);
        this.years = data.map((expense: Expense) => {
          return expense.year;
        });
        this.years = [...new Set(this.years)];
      });
    this.expenseForm = this.formBuilder.group({
      month: [this.getCurrentMonth().toLowerCase()],
      year: [new Date().getFullYear()],
    });
    this.fetchExpenses(this.getCurrentMonth(), this.getCurrentYear());
  }
}
