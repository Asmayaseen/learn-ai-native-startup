export interface MonthlyProjectionInput {
  month: number;
  activeShops: number;
  pricePerShopUsd: number;
  directCostPerShopUsd: number;
  servicesRevenueUsd: number;
  trainingRevenueUsd: number;
  fixedCostsUsd: number;
}

export interface MonthlyProjectionRow {
  month: number;
  activeShops: number;
  recurringRevenueUsd: number;
  servicesRevenueUsd: number;
  trainingRevenueUsd: number;
  totalRevenueUsd: number;
  totalDirectCostUsd: number;
  contributionI: number;
  fixedCostsUsd: number;
  netCashFlowUsd: number;
  endingCashUsd: number;
}

export function round2(n: number): number {
  return Number(n.toFixed(2));
}

export function calculateBreakEvenShops(
  fixedCostsUsd: number,
  pricePerShopUsd: number,
  directCostPerShopUsd: number
): number {
  const contributionPerShop = pricePerShopUsd - directCostPerShopUsd;
  if (contributionPerShop <= 0) {
    throw new Error("NEGATIVE_CONTRIBUTION_PER_SHOP");
  }
  return Math.ceil(fixedCostsUsd / contributionPerShop);
}

export function calculateRunwayMonths(cashUsd: number, monthlyBurnUsd: number): number {
  if (monthlyBurnUsd <= 0) return Infinity;
  return round2(cashUsd / monthlyBurnUsd);
}

export function runTwelveMonthModel(
  startingCashUsd: number,
  months: MonthlyProjectionInput[]
): MonthlyProjectionRow[] {
  let cash = startingCashUsd;
  return months.map((m) => {
    const recurringRevenueUsd = m.activeShops * m.pricePerShopUsd;
    const totalRevenueUsd = recurringRevenueUsd + m.servicesRevenueUsd + m.trainingRevenueUsd;
    const totalDirectCostUsd = m.activeShops * m.directCostPerShopUsd;
    const contributionI = totalRevenueUsd - totalDirectCostUsd;
    const netCashFlowUsd = contributionI - m.fixedCostsUsd;
    cash += netCashFlowUsd;

    return {
      month: m.month,
      activeShops: m.activeShops,
      recurringRevenueUsd: round2(recurringRevenueUsd),
      servicesRevenueUsd: round2(m.servicesRevenueUsd),
      trainingRevenueUsd: round2(m.trainingRevenueUsd),
      totalRevenueUsd: round2(totalRevenueUsd),
      totalDirectCostUsd: round2(totalDirectCostUsd),
      contributionI: round2(contributionI),
      fixedCostsUsd: round2(m.fixedCostsUsd),
      netCashFlowUsd: round2(netCashFlowUsd),
      endingCashUsd: round2(cash)
    };
  });
}

// Cap table dilution across sequential rounds:
// Each round multiplies existing holders by (1 - roundDilutionFraction)
export function calculateFounderShareAfterRounds(
  initialOwnershipPercent: number,
  roundDilutionFractions: number[]
): number[] {
  let current = initialOwnershipPercent;
  return roundDilutionFractions.map((frac) => {
    current = current * (1 - frac);
    return round2(current);
  });
}