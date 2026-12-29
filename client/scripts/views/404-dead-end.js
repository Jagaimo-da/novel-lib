import { RouterControllerV2 } from "../controllers/RouterControllerV2.js";
class F04DeadEndViewService {
    static main() {
        RouterControllerV2.receive();
        F04DeadEndViewService.fillCurrentUrl();
        F04DeadEndViewService.cleanErrorMsg();
    }
    static fillCurrentUrl() {
        const currentUrlElem = document.querySelector(".overview__currentUrl");
        currentUrlElem.textContent = window.location.href;
    }
    static cleanErrorMsg() {
        const errorMsgElem = document.querySelector(".overview__errorMsg");
        //clean_whitespaceOnlyNodes(errorMsgElem);
    }
}
F04DeadEndViewService.main();
