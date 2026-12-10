import { CycleTimeRepository } from '../repositories/cycleTimeRepository';
import { CycleTimeSummary,PrstatusResult } from '../types/analytics.types';

const cache = require('../config/redis');

export class AnalyticsService { 
    private cycleRepo = new CycleTimeRepository();

    async getCycleTimeSummary(
        repoId: number,
        days: number = 30
    ): Promise<CycleTimeSummary | null> {
        try {
            const cacheKey = `cycle_summary:repo_${repoId}:${days}days`;
            const cached: CycleTimeSummary | null = await cache.get(cacheKey);
            if (cached) {
                return cached;
            }

            const result = await this.cycleRepo.getSummary(repoId, days);
            if (result) {
                await cache.set(cacheKey, result, 600);
            }
            return result;
        } catch (e: unknown) {
            const errorMsg = e instanceof Error ? e.message : String(e);
            console.error('Something went wrong at the service layer:', errorMsg);
            throw e;
        }
    }
    async getPrStatus(repoId:number):Promise<PrstatusResult[]>{
        try{
            const prs = await this.cycleRepo.getOpenPrsWaiting(repoId);
            const result=prs.map((pr)=>({
                title:pr.title,
                waitingHours:pr.waiting_hours,
                isStale:pr.waiting_hours>48,
                needsReview:pr.review_count==0,
            }))
            return result
        }catch(e:unknown){
            const errorMsg = e instanceof Error ? e.message : String(e);
            console.error('Something went wrong at the service layer:', errorMsg);
            throw e;
        }
    }
}

