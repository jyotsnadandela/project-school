export interface SchoolPayload {
  name: string;
  location: string;
  city: string;
  state: string;
  feeRange: string;
  minAnnualFee: number | null;
  maxAnnualFee: number | null;
  hasPlayground: boolean;
  playgroundRating: number | null;
  facilitiesSummary: string | null;
  sourceUrls: string | null;
}

export interface SearchQueryPayload {
  queryText: string;
  minFee: number | null;
  maxFee: number | null;
  mustHavePlayground: boolean;
  city: string | null;
}

export interface School {
  id: number;
  name: string;
  location: string;
  city: string;
  state: string;
  country: string;
  feeRange: string;
  minAnnualFee: number | null;
  maxAnnualFee: number | null;
  hasPlayground: boolean;
  playgroundRating: number | null;
  facilitiesSummary: string | null;
  sourceUrls: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SearchQuery {
  id: number;
  queryText: string;
  minFee: number | null;
  maxFee: number | null;
  mustHavePlayground: boolean;
  city: string | null;
  createdAt: string;
}

export interface SearchRequestBody {
  minFee: number | null;
  maxFee: number | null;
  mustHavePlayground: boolean;
  city: string | null;
}

export interface SearchResponse {
  schools: School[];
  count: number;
}

export interface TopSchoolsResponse {
  schools: School[];
}
