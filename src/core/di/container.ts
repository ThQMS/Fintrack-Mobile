import { createApiClient } from '../network/api-client';
import { getDatabase } from '../database/db';
import { NetworkStatusImpl } from '../network/network-status';
import { Config } from '../config';

import { AuthLocalDataSource } from '../../features/auth/data/datasources/auth-local.datasource';
import { AuthRemoteDataSource } from '../../features/auth/data/datasources/auth-remote.datasource';
import { AuthRepositoryImpl } from '../../features/auth/data/repositories/auth-repository.impl';
import { AuthRepository } from '../../features/auth/domain/repositories/auth-repository.interface';
import { LoginUseCase } from '../../features/auth/domain/use-cases/login.use-case';
import { RegisterUseCase } from '../../features/auth/domain/use-cases/register.use-case';

import { TransactionRemoteDataSource } from '../../features/transactions/data/datasources/transaction-remote.datasource';
import { TransactionLocalDataSource } from '../../features/transactions/data/datasources/transaction-local.datasource';
import { TransactionRepositoryImpl } from '../../features/transactions/data/repositories/transaction-repository.impl';
import { TransactionRepository } from '../../features/transactions/domain/repositories/transaction-repository.interface';
import { CreateTransactionUseCase } from '../../features/transactions/domain/use-cases/create-transaction.use-case';
import { GetTransactionsUseCase } from '../../features/transactions/domain/use-cases/get-transactions.use-case';
import { GetMonthlySummaryUseCase } from '../../features/transactions/domain/use-cases/get-monthly-summary.use-case';
import { GetCashFlowUseCase } from '../../features/transactions/domain/use-cases/get-cash-flow.use-case';
import { GetDashboardSummaryUseCase } from '../../features/transactions/domain/use-cases/get-dashboard-summary.use-case';
import { GetPeriodReportUseCase } from '../../features/reports/domain/use-cases/get-period-report.use-case';
import { GetCategoryReportUseCase } from '../../features/reports/domain/use-cases/get-category-report.use-case';

export interface Container {
  // Repositories
  transactionRepository: TransactionRepository;
  authRepository: AuthRepository;
  // UseCases — auth
  loginUseCase: LoginUseCase;
  registerUseCase: RegisterUseCase;
  // UseCases — transactions
  createTransactionUseCase: CreateTransactionUseCase;
  getTransactionsUseCase: GetTransactionsUseCase;
  getMonthlySummaryUseCase: GetMonthlySummaryUseCase;
  getCashFlowUseCase: GetCashFlowUseCase;
  // UseCases — dashboard
  getDashboardSummaryUseCase: GetDashboardSummaryUseCase;
  // UseCases — reports
  getPeriodReportUseCase: GetPeriodReportUseCase;
  getCategoryReportUseCase: GetCategoryReportUseCase;
}

let _container: Container | null = null;

export function buildContainer(): Container {
  const apiClient = createApiClient(Config.API_URL);
  const db = getDatabase();
  const network = new NetworkStatusImpl();

  // auth
  const authRepository: AuthRepository = new AuthRepositoryImpl(
    new AuthRemoteDataSource(apiClient),
    new AuthLocalDataSource(),
  );

  // transactions
  const transactionRemote = new TransactionRemoteDataSource(apiClient);
  const transactionLocal = new TransactionLocalDataSource(db);
  const transactionRepo: TransactionRepository = new TransactionRepositoryImpl(
    transactionRemote,
    transactionLocal,
    network,
  );

  return {
    transactionRepository: transactionRepo,
    authRepository,

    loginUseCase: new LoginUseCase(authRepository),
    registerUseCase: new RegisterUseCase(authRepository),

    createTransactionUseCase: new CreateTransactionUseCase(transactionRepo),
    getTransactionsUseCase: new GetTransactionsUseCase(transactionRepo),
    getMonthlySummaryUseCase: new GetMonthlySummaryUseCase(transactionRepo),
    getCashFlowUseCase: new GetCashFlowUseCase(transactionRepo),

    getDashboardSummaryUseCase: new GetDashboardSummaryUseCase(transactionRepo),

    getPeriodReportUseCase: new GetPeriodReportUseCase(transactionRepo),
    getCategoryReportUseCase: new GetCategoryReportUseCase(transactionRepo),
  };
}

export function getContainer(): Container {
  if (!_container) {
    _container = buildContainer();
  }
  return _container;
}

// Nunca use getContainer() diretamente em componentes — apenas nos hooks customizados
