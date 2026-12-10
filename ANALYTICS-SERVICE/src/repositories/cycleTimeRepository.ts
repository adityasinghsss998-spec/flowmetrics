import { QueryTypes } from 'sequelize';
import { RawCycleTimeSummaryRow,RawOpenPrRow } from '../types/analytics.types';

// Importing existing database connection from config (CommonJS module)
const { sequelize } = require('../config/database');

export class CycleTimeRepository {
    async getSummary(repoId: number, days: number): Promise<RawCycleTimeSummaryRow | null> {
        try {
            const result = (await sequelize.query(
                `
                SELECT
                    COUNT(*) as total_prs_merged,
                    ROUND(AVG(cycle_time_hours), 2) as avg_cycle_hours,
                    ROUND(AVG(lead_time_hours), 2) as avg_lead_time_hours,
                    ROUND(
                        AVG(TIMESTAMPDIFF(MINUTE, pr_opened_at, first_review_at) / 60.0),
                        2
                    ) as avg_time_to_first_review_hours,
                    ROUND(MIN(cycle_time_hours), 2) as fastest_merge_hours,
                    ROUND(MAX(cycle_time_hours), 2) as slowest_merge_hours,
                    ROUND(AVG(additions + deletions), 0) as avg_pr_size_lines,
                    ROUND(AVG(commits_count), 1) as avg_commits_per_pr
                FROM pull_requests
                WHERE repo_id = :repoId
                AND state = 'merged'
                AND pr_merged_at > NOW() - INTERVAL :days DAY
            `,
                {
                    replacements: { repoId, days },
                    type: QueryTypes.SELECT,
                }
            )) as RawCycleTimeSummaryRow[];

            return result[0] || null;
        } catch (e: unknown) {
            const errorMsg = e instanceof Error ? e.message : String(e);
            console.error('Something went wrong at the repo layer:', errorMsg);
            throw e;
        }
    }

    async getOpenPrsWaiting(repoId:number):Promise<RawOpenPrRow[]>{
        try{
            const result=(await sequelize.query(
                `SELECT
                   pr.id,
                pr.number,
                pr.title,
                pr.author_username,

                ROUND(TIMESTAMPDIFF(MINUTE,pr.pr_opened_at,NOW())/60.0,1)
                as waiting_hours,
                COUNT(r.id) as review_count
                FROM pull_requests pr
                LEFT JOIN pr_reviews r ON r.pr_id=pr.id

                WHERE pr.repo_id=:repoId
                AND pr.state='open'
                GROUP BY pr.id,
                pr.number, pr.title, pr.author_username
            ORDER BY pr.pr_opened_at ASC

                 `,
                 {
                    replacements:{repoId},
                    type:QueryTypes.SELECT,

                 }
            )

            ) as RawOpenPrRow[]

            return result;
        }catch(e:unknown){
            const errorMsg = e instanceof Error ? e.message : String(e);
            console.error('Something went wrong at the repo layer:', errorMsg);
            throw e;
        }

    }
}

