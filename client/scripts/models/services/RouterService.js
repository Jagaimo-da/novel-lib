export default class RouterService {
    static clearSlashes({ pathstr }) {
        const slashes_cleared = pathstr
            .toString()
            .replace(
        /* searchValue= */ /\/$/, 
        /* replaceValue= */ '')
            .replace(
        /* searchValue= */ /^\//, 
        /* replaceValue= */ '');
        return slashes_cleared;
    }
    static config({ router }, options) {
        const mode_conditional = (options
            && options.mode
            && options.mode == 'browser-history'
            && !!(history.pushState));
        router.mode = mode_conditional
            ? 'browser-history'
            : 'hash-history';
        const root_conditional = (options
            && options.pathname__root);
        if (root_conditional) {
            const slashes_cleared = RouterService.clearSlashes(
            /* {}= */ {
                pathstr: options.pathname__root
            });
            router.pathname__root = `/${slashes_cleared}/`;
        }
        else {
            router.pathname__root = '/';
        }
        router.decoded_href = new URL(
        /* url= */ decodeURI(window.location.href));
        router.origin_root_dirURL = new URL(
        /* url= */ router.pathname__root, 
        /* base= */ router.decoded_href.origin);
        return router;
    }
    static add({ handler, re = '', router }) {
        const newRoute = {
            re: re,
            handler: handler
        };
        if (!router.routes) {
            router.routes = [];
        }
        router.routes.push(newRoute);
        return this;
    }
    static addAsync({ handler, re = '', router }) {
        const newRoute = {
            re: re,
            handler: handler
        };
        if (!router.routes__async) {
            router.routes__async = [];
        }
        router.routes__async.push(newRoute);
        return router;
    }
    static remove({ param, router }) {
        for (const [index, route] of router.routes.entries()) {
            const handler_match = route.handler === param;
            const stringRegex_match = route.re.toString() === param.toString();
            const conditional = (handler_match
                || stringRegex_match);
            if (conditional) {
                router.routes.splice(index, 1);
                break;
            }
        }
        return router;
    }
    static removeAsync({ param, router }) {
        for (const [index, route] of router.routes__async.entries()) {
            const handler_match = route.handler === param;
            const stringRegex_match = route.re.toString() === param.toString();
            const conditional = (handler_match
                || stringRegex_match);
            if (conditional) {
                router.routes__async.splice(index, 1);
                break;
            }
        }
        return router;
    }
    static flush({ router }) {
        router.routes = [];
        router.routes__async = [];
        router.mode = null;
        router.pathname__root = '/';
        return router;
    }
    static check({ debug = false, f, router }) {
        if (debug) {
            console.log(`fragment: ${f}`);
            console.log(`href: ${router.decoded_href.href}`);
            console.log(`origin: ${router.decoded_href.origin}`);
            console.log(`pathname: ${router.decoded_href.pathname}`);
            console.log(`pathname__root: ${router.pathname__root}`);
        }
        const fragment = f;
        for (const [index, route] of router.routes.entries()) {
            const match = fragment.match(
            /* regexp= */ route.re);
            if (match) {
                match.shift();
                route.handler.apply(
                /* thisArg= */ {}, 
                /* argArray= */ [
                    match
                ]);
                break;
            }
        }
        return router;
    }
    static async checkAsync({ debug = false, f, router }) {
        if (debug) {
            console.log(`fragment: ${f}`);
            console.log(`href: ${router.decoded_href.href}`);
            console.log(`origin: ${router.decoded_href.origin}`);
            console.log(`pathname: ${router.decoded_href.pathname}`);
            console.log(`set root: ${router.pathname__root}`);
        }
        const fragment = f;
        for (const [index, route] of router.routes__async.entries()) {
            const match = fragment.match(
            /* regexp= */ route.re);
            if (match) {
                match.shift();
                await route.handler.apply(
                /* thisArg= */ {}, 
                /* argArray */ [
                    match
                ]);
                break;
            }
        }
        return router;
    }
}
