import { Result, ok, err } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import { Transaction } from '../entities/transaction';
import { Money } from '../value-objects/money';
import {
  CashFlowData,
  CashFlowMonths,
  CategorySummary,
  MonthlySummary,
  TransactionRepository,
} from '../repositories/transaction-repository.interface';
import { GetCashFlowUseCase } from './get-cash-flow.use-case';
import { GetMonthlySummaryUseCase } from './get-monthly-summary.use-case';

export interface DashboardMonthIndicator {
  direction: 'up' | 'down' | 'flat';
  currentBalance: Money;
  previousBalance: Money;
  difference: Money;
}

export interface DashboardSummary {
  balance: Money;
  trendVsPreviousMonth: DashboardMonthIndicator;
  byCategory: CategorySummary[];
  currentBalance: Money;
  monthIncome: Money;
  monthExpenses: Money;
  recentTransactions: Transaction[];
  categoryDistribution: CategorySummary[];
  previousMonthIndicator: DashboardMonthIndicator;
  monthlySummary: MonthlySummary;
  cashFlow: CashFlowData[];
}

export interface DashboardParams {
  accountId: string;
  year?: number;
  month?: number;
  cashFlowMonths?: CashFlowMonths;
}

export class GetDashboardSummaryUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(
    params: DashboardParams,
  ): Promise<Result<DashboardSummary, Failure>> {
    const now = new Date();
    const year = params.year ?? now.getFullYear();
    const month = params.month ?? now.getMonth() + 1;
    const cashFlowMonths = params.cashFlowMonths ?? 6;
    const previousMonthDate = new Date(year, month - 2, 1);

    const monthlySummaryUseCase = new GetMonthlySummaryUseCase(this.repository);
    const monthlySummaryResult = await monthlySummaryUseCase.execute({
      accountId: params.accountId,
      year,
      month,
    });
    if (monthlySummaryResult.isErr()) {
      return err(monthlySummaryResult.error);
    }

    const previousSummaryResult = await monthlySummaryUseCase.execute({
      accountId: params.accountId,
      year: previousMonthDate.getFullYear(),
      month: previousMonthDate.getMonth() + 1,
    });
    if (previousSummaryResult.isErr()) {
      return err(previousSummaryResult.error);
    }

    const cashFlowResult = await new GetCashFlowUseCase(
      this.repository,
    ).execute({
      accountId: params.accountId,
      months: cashFlowMonths,
    });
    if (cashFlowResult.isErr()) {
      return err(cashFlowResult.error);
    }

    const transactionsResult = await this.repository.findAll({
      accountId: params.accountId,
    });
    if (transactionsResult.isErr()) {
      return err(transactionsResult.error);
    }

    const currentBalanceResult = this.calculateBalance(
      transactionsResult.value,
    );
    if (currentBalanceResult.isErr()) {
      return err(currentBalanceResult.error);
    }

    const monthlySummary = monthlySummaryResult.value;
    const previousSummary = previousSummaryResult.value;
    const trendVsPreviousMonth = this.monthIndicator(
      monthlySummary.balance,
      previousSummary.balance,
    );

    return ok({
      balance: currentBalanceResult.value,
      trendVsPreviousMonth,
      byCategory: monthlySummary.byCategory,
      currentBalance: currentBalanceResult.value,
      monthIncome: monthlySummary.income,
      monthExpenses: monthlySummary.expenses,
      recentTransactions: this.recentTransactions(transactionsResult.value),
      categoryDistribution: monthlySummary.byCategory,
      previousMonthIndicator: trendVsPreviousMonth,
      monthlySummary,
      cashFlow: cashFlowResult.value,
    });
  }

  private calculateBalance(
    transactions: Transaction[],
  ): Result<Money, Failure> {
    const income = this.sumByType(transactions, 'income');
    const expenses = this.sumByType(transactions, 'expense');
    return income.subtract(expenses);
  }

  private sumByType(
    transactions: Transaction[],
    type: 'income' | 'expense',
  ): Money {
    return transactions
      .filter(transaction => transaction.type === type)
      .reduce(
        (total, transaction) => total.add(transaction.amount),
        Money.zero(),
      );
  }

  private recentTransactions(transactions: Transaction[]): Transaction[] {
    return [...transactions]
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 5);
  }

  private monthIndicator(
    currentBalance: Money,
    previousBalance: Money,
  ): DashboardMonthIndicator {
    if (currentBalance.equals(previousBalance)) {
      return {
        direction: 'flat',
        currentBalance,
        previousBalance,
        difference: Money.zero(),
      };
    }

    if (currentBalance.isGreaterThan(previousBalance)) {
      const differenceResult = currentBalance.subtract(previousBalance);
      return {
        direction: 'up',
        currentBalance,
        previousBalance,
        difference: differenceResult.isErr()
          ? Money.zero()
          : differenceResult.value,
      };
    }

    const differenceResult = previousBalance.subtract(currentBalance);
    return {
      direction: 'down',
      currentBalance,
      previousBalance,
      difference: differenceResult.isErr()
        ? Money.zero()
        : differenceResult.value,
    };
  }
}
