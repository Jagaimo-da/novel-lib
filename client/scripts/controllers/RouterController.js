import RouterEmitterService from "../models/services/RouterEmitterService.js";
import RouterReceiverService from "../models/services/RouterReceiverService.js";
import RouterService from "../models/services/RouterService.js";
export default class RouterController {
    static initialize_router({ pathname__root }) {
        const router = {
            decoded_href: null,
            interval: null,
            mode: null,
            origin_root_dirURL: null,
            pathname__root: null,
            routes: [],
            routes__async: []
        };
        RouterService.config(
        /* {}= */ {
            router: router
        }, 
        /* options= */ {
            mode: "browser-history",
            pathname__root: pathname__root
        });
        return router;
    }
    static emit({ router, routes }) {
        for (const route of routes) {
            const handler = function (l_match, l_html_fileURL = route.html_fileURL, l_router = router) {
                RouterEmitterService.navigate(
                /* {}= */ {
                    html_fileURL: l_html_fileURL,
                    router: l_router
                });
            };
            RouterService.add(
            /* {}= */ {
                handler: handler,
                re: route.re,
                router: router
            });
        }
        const fragment = RouterEmitterService.get_shaft(
        /* {}= */ {
            router: router
        });
        RouterService.check(
        /* {}= */ {
            f: fragment,
            router: router
        });
    }
    static receive({ re, router }) {
        const display_URL = RouterReceiverService.get_display_url(
        /* {}= */ {
            router: router
        });
        RouterReceiverService.update_history(
        /* {}= */ {
            display_url: display_URL,
            router: router
        });
        const routed_param = RouterReceiverService.get_routed(
        /* {}= */ {
            router: router
        });
        const match = routed_param.match(
        /* regexp= */ re);
        return match;
    }
}
