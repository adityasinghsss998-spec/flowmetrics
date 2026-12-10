import { Router } from 'express';
import { getCycleTimeSummary } from '../../controllers/analyticsController';

/**
 * Route definition in TypeScript (Replica of routes/v1/index.js)
 * 
 * TypeScript Highlights:
 * 1. Express Router instance explicitly typed as `Router`.
 * 2. `router.get` automatically validates that `getCycleTimeSummary` satisfies the `RequestHandler` signature.
 * 3. Standard ES module export: `export default router;`
 */
const router: Router = Router();

router.get('/cycle-time/summary', getCycleTimeSummary);
router.get('/isstale')
export default router;

