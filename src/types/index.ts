export interface FinancialSummary {
  totalIncome: number
  totalExpense: number
  balance: number
}

export interface CategoryBreakdown {
  category: string
  amount: number
  percentage: number
}

export interface BudgetStatus {
  category: string
  allocated: number
  spent: number
  remaining: number
  isOverBudget: boolean
  ratioPercentage: number
}