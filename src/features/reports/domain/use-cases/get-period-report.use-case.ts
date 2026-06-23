import { Result } from '../../../../core/error/result';
import { Failure } from '../../../../core/error/failures';
import {
  CashFlowData,
  CashFlowMonths,
  TransactionRepository,
} from '../../../transactions/domain/repositories/transaction-repository.interface';
import { GetCashFlowUseCase } from '../../../transactions/domain/use-cases/get-cash-flow.use-case';

export class GetPeriodReportUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  execute(
    accountId: string,
    months: CashFlowMonths = 6,
  ): Promise<Result<CashFlowData[], Failure>> {
    return new GetCashFlowUseCase(this.repository).execute({
      accountId,
      months,
    });
  }
}
