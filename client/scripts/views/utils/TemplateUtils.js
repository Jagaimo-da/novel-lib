import { URLController } from '../../controllers/URLController.js';
export class TemplateUtils {
    static async get_template_holder({ template_fileURL }) {
        const response = await fetch(
        /* input= */ template_fileURL, 
        /* init= */ {
            method: "GET",
            headers: {
                "Content-Type": "text/html"
            }
        });
        const responseText = await response.text();
        const template_holder = document.createElement(
        /* tagName= */ "template");
        template_holder.innerHTML = responseText;
        return template_holder;
    }
    static get_template_from_holder({ template_holder, querySelector = undefined, template_index = undefined }) {
        let return_template;
        if (template_index != undefined) {
            const templates = template_holder.content.querySelectorAll(
            /* selectors= */ "*");
            return_template = templates[template_index];
        }
        else if (querySelector) {
            const templates = template_holder.content.querySelectorAll(
            /* selectors= */ querySelector);
            return_template = templates[0];
        }
        else {
            const templates = template_holder.content.querySelectorAll(
            /* selectors= */ "template");
            return_template = templates[0];
        }
        return return_template;
    }
    static get_node_from_template(template) {
        const node = template.content.cloneNode(
        /* subtree= */ true);
        return node;
    }
    static async include_w3_html({ root_path_segment_count }) {
        while (true) {
            const elems_with_w3 = document.querySelectorAll(
            /* selectors= */ "[w3-include-html]");
            console.log(elems_with_w3);
            if (elems_with_w3.length) {
                const prms_collector = [];
                for (const [index, elem] of Array.from(elems_with_w3).entries()) {
                    const get_prms = async () => {
                        const template_filename = elem.getAttribute(
                        /* qualifiedName= */ "w3-include-html");
                        const template_fileURL = URLController.make_URL_from_site_root(
                        /* {}= */ {
                            nonroot_path_segments: [
                                "client",
                                "templates",
                                template_filename
                            ],
                            root_path_segment_count: root_path_segment_count
                        });
                        const template_holder = await TemplateUtils.get_template_holder(
                        /* {}= */ {
                            template_fileURL: template_fileURL
                        });
                        const template = TemplateUtils.get_template_from_holder(
                        /* {}= */ {
                            template_holder: template_holder
                        });
                        const elem_from_template = TemplateUtils.get_node_from_template(
                        /* template= */ template);
                        elem.setAttribute(
                        /* qualifiedName= */ "was-include-html", 
                        /* value= */ template_filename);
                        elem.removeAttribute(
                        /* qualifiedName= */ "w3-include-html");
                        elem.replaceChildren(
                        /* ...nodes= */ ...[
                            elem_from_template
                        ]);
                    };
                    const prms = get_prms();
                    prms_collector.push(
                    /* ...items= */ ...[
                        prms
                    ]);
                }
                await Promise.all(
                /* values= */ prms_collector);
            }
            else {
                console.log("finished loading w3");
                break;
            }
        }
    }
}
