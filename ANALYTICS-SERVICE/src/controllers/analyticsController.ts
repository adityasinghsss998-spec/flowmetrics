import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analyticsService';
import {
    GetCycleTimeQueryParams, 
    ApiResponse,
    CycleTimeSummary,
} from '../types/analytics.types';

const analyticsService = new AnalyticsService();

/**
 * AnalyticsController (TypeScript replica of analyticsController.js)
 * 
 * TypeScript Highlights:
 * 1. Express `Request` type parameters:
 *    `Request<ParamsDictionary, ResBody, ReqBody, ReqQuery>`
 *    Passing `GetCycleTimeQueryParams` as the 4th generic gives autocomplete & compile-time checking for `req.query.repoId`.
 * 2. Express `Response<ApiResponse<CycleTimeSummary>>`: Ensures `res.json(...)` strictly complies with the response DTO.
 * 3. Type narrowing & runtime validation: `typeof repoId === 'string'`, parsing to integers, and checking `isNaN`.
 * 4. Safe error handling: In TypeScript, errors caught in `catch (e)` are typed as `unknown` (since in JS anything can be thrown).
 *    Using `e instanceof Error ? e.message : '...'` is the standard type-safe pattern.
 */
export const getCycleTimeSummary = async (
    req: Request<{}, ApiResponse<CycleTimeSummary>, {}, GetCycleTimeQueryParams>,
    res: Response<ApiResponse<CycleTimeSummary>>
): Promise<void> => {
    try {
        const { repoId, days = '30' } = req.query;

        if (!repoId) {
            res.status(400).json({ message: 'repoId is required' });
            return;
        }

        const parsedRepoId = parseInt(repoId, 10);
        const parsedDays = parseInt(days, 10);

        if (isNaN(parsedRepoId) || isNaN(parsedDays)) {
            res.status(400).json({ message: 'repoId and days must be valid numbers' });
            return; 
        }

        const result = await analyticsService.getCycleTimeSummary(
            parsedRepoId,
            parsedDays
        );

        res.status(200).json({ data: result || undefined });
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Internal server error';
        res.status(400).json({ message });
    }
};
export const getPrStatus=async(req:Request,res:Response):Promise<void>=>{
    try{
        const {repoId}=req.query;
        if (!repoId) {
             res.status(400).json({ message: 'repoId is required' });
        }
        const result = await analyticsService.getPrStatus(parseInt(repoId as string, 10));
         res.status(200).json({ data: result });
    }catch(e:unknown){
        const message=e instanceof Error?e.message:'';
        res.status(400).json({message})
    }

}

