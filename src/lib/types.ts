export type Billionaire = {
  id: string;
  name: string;
  squareImage: string;
  netWorth: number;
  industries: string[];
};

export type FinancialAsset = {
  exchange?: string;
  ticker?: string;
  exerciseOptionPrice?: number;
  companyName?: string;
  numberOfShares?: number;
  sharePrice?: number;
  currencyCode?: string;
  exchangeRate?: number;
  interactive?: boolean;
  currentPrice?: number;
};

export type BillionaireDetail = Billionaire & {
  country?: string;
  state?: string;
  city?: string;
  position?: number;
  thumbnail?: string;
  bio?: string[];
  about?: string[];
  financialAssets?: FinancialAsset[];
};
