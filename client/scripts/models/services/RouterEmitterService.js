import RouterService from "./RouterService.js";
export default class RouterEmitterService {
    static get_shaft({ clearSlashes = true, router }) {
        let shaft = '';
        if (router.mode === 'browser-history') {
            const decoded_pathname = router.decoded_href.pathname;
            shaft = router.pathname__root != '/'
                ? decoded_pathname.replace(
                /* searchValue= */ router.pathname__root, 
                /* replaceValue= */ '')
                : decoded_pathname;
        }
        else {
            const match = router.decoded_href.href.match(/#(.*)$/);
            shaft = match
                ? match[1]
                : '';
        }
        if (clearSlashes) {
            shaft = RouterService.clearSlashes(
            /* {}= */ {
                pathstr: shaft
            });
        }
        return shaft;
    }
    static listen({ router }) {
        let current = RouterEmitterService.get_shaft(
        /* {}= */ {
            router: router
        });
        const fn = function (l_router = router) {
            console.log("hey! listen");
            if (current !== RouterEmitterService.get_shaft(
            /* {}= */ {
                router: router
            })) {
                current = RouterEmitterService.get_shaft(
                /* {}= */ {
                    router: router
                });
                RouterService.check(
                /* {}= */ {
                    f: current,
                    router: l_router
                });
            }
        };
        clearInterval(router.interval);
        //router.interval = setInterval(fn, 50);
        return router;
    }
    static navigate({ html_fileURL, router }) {
        const shaft = RouterEmitterService.get_shaft(
        /* {}= */ {
            clearSlashes: true,
            router: router
        });
        html_fileURL.search = router.decoded_href.search;
        html_fileURL.hash = router.decoded_href.hash;
        html_fileURL.searchParams.append(
        /* name= */ "routed", 
        /* value= */ shaft);
        window.location.assign(
        /* url= */ html_fileURL);
    }
}
;
