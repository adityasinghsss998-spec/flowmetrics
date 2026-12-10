/**
 * Types & Interfaces for Analytics (Cycle Time & DORA metrics)
 * 
 * TypeScript Concept:
 * - In TypeScript, we declare interfaces/types to define the exact shape of data across our layers.
 * - This provides autocomplete, compile-time verification, and prevents runtime bugs
 *   (e.g., typos like accessing `res.total_pr` instead of `res.total_prs_merged`).
 */

import { intersection } from "zod";

// 1. Raw Database Row (Output of the raw SQL query in the repository)
export interface RawCycleTimeSummaryRow {
    total_prs_merged: number;
    avg_cycle_hours: number | null;
    avg_lead_time_hours: number | null;
    avg_time_to_first_review_hours: number | null;
    fastest_merge_hours: number | null;
    slowest_merge_hours: number | null;
    avg_pr_size_lines: number | null;
    avg_commits_per_pr: number | null;
}

// 2. Service DTO (Data Transfer Object returned by the service layer)
export interface CycleTimeSummary {
    total_prs_merged: number;
    avg_cycle_hours: number | null;
    avg_lead_time_hours: number | null;
    avg_time_to_first_review_hours: number | null;
    fastest_merge_hours: number | null;
    slowest_merge_hours: number | null;
    avg_pr_size_lines: number | null;
    avg_commits_per_pr: number | null;
}

// 3. Controller Query Parameters Type (Express req.query)
// Express parses query string values as strings or string arrays.
export interface GetCycleTimeQueryParams {
    repoId?: string;
    days?: string;
}

// 4. Standard API Response Envelope
export interface ApiResponse<T> {
    data?: T;
    message?: string;
}



export interface PrstatusResult {
    title: string;
    waitingHours: number;
    isStale: boolean;
    needsReview: boolean;
}

// Shape of one row coming directly out of the MySQL query
export interface RawOpenPrRow {
    id: number;
    title: string;
    author_username: string;
    waiting_hours: number;
    review_count: number;
}

