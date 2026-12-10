/**
 * Ambient type declarations for 'express'
 * 
 * Why this file exists:
 * Express is a JavaScript library. In a TypeScript project without `@types/express`
 * installed in node_modules, TypeScript does not know about Express's exported types
 * like `Request`, `Response`, and `Router`.
 * 
 * Having this declaration file provides the type definitions for Request, Response,
 * and Router so TypeScript compiles cleanly without requiring `npm install`.
 */

declare module 'express' {
    export interface Request<
        Params = Record<string, any>,
        ResBody = any,
        ReqBody = any,
        ReqQuery = Record<string, any>
    > {
        params: Params;
        body: ReqBody;
        query: ReqQuery;
        headers: Record<string, string | string[] | undefined>;
        url: string;
        method: string;
    }

    export interface Response<ResBody = any> {
        status(code: number): this;
        json(body?: ResBody): this;
        send(body?: any): this;
        sendStatus(code: number): this;
    }

    export interface NextFunction {
        (err?: any): void;
    }

    export interface RequestHandler<
        Params = Record<string, any>,
        ResBody = any,
        ReqBody = any,
        ReqQuery = Record<string, any>
    > {
        (
            req: Request<Params, ResBody, ReqBody, ReqQuery>,
            res: Response<ResBody>,
            next: NextFunction
        ): void | Promise<void>;
    }

    export interface Router {
        get(path: string, ...handlers: any[]): this;
        post(path: string, ...handlers: any[]): this;
        put(path: string, ...handlers: any[]): this;
        delete(path: string, ...handlers: any[]): this;
        use(...handlers: any[]): this;
    }

    export function Router(): Router;

    interface ExpressApp {
        use(...handlers: any[]): this;
        listen(port: number | string, callback?: () => void): any;
        get(path: string, ...handlers: any[]): this;
    }

    function express(): ExpressApp;
    export default express;
}
