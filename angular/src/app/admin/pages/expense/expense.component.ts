import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { AdminService } from '../../admin.service';
import { Expense } from '../../models';

Chart.register(ChartDataLabels);

@Component({
  selector: 'app-expense',
  templateUrl: './expense.component.html',
  styleUrls: ['./expense.component.scss'],
})
export class ExpenseComponent implements AfterViewInit {
  @ViewChild('chart', { static: false })
  chartCanvas: ElementRef<HTMLCanvasElement> | undefined;

  chart: Chart | undefined;
  data: Expense[] = [];

  constructor(private service: AdminService) {}

  ngAfterViewInit() {
    const currentYear = new Date().getFullYear();
    this.service.getExpenses(currentYear).subscribe((expense: Expense[]) => {
      this.data = expense;
      const ctx = this.chartCanvas?.nativeElement.getContext('2d');
      if (ctx) {
        this.chart = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: this.data
              .filter((expenses: Expense) => {
                return expenses.month;
              })
              .map((expenses: Expense) => expenses.month.toUpperCase()),
            datasets: [
              {
                data: this.data
                  .filter((expenses: Expense) => {
                    return expenses.total_expenses;
                  })
                  .map((expenses: Expense) => expenses.total_expenses),
                backgroundColor: [
                  'rgb(255, 99, 132)',
                  'rgb(255, 159, 64)',
                  'rgb(255, 205, 86)',
                  'rgb(75, 192, 192)',
                  'rgb(54, 162, 235)',
                  'rgb(153, 102, 255)',
                  'rgb(210, 23, 107)',
                  'rgb(255, 0, 0)',
                  'rgb(0, 125, 0)',
                  'rgb(98, 150, 255)',
                  'rgb(255, 155, 0)',
                  'rgb(255, 200, 255)',
                ],
                datalabels: {
                  labels: {
                    values: {
                      align: 'start',
                      anchor: 'start',
                      color: function (ctx) {
                        return ctx.dataset.backgroundColor as string;
                      },
                      formatter: function (value) {
                        return value;
                      },
                      offset: -4,
                      font: {
                        weight: 'bold',
                        size: 16,
                      },
                    },
                  },
                },
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: {
                  font: {
                    weight: 'bold',
                  },
                },
              },
              title: {
                position: 'bottom',
                display: true,
                text: "This year's Expenses so far",
                font: {
                  weight: 'bold',
                  size: 20,
                },
              },
            },
          },
        });
      }
    });
  }
}
