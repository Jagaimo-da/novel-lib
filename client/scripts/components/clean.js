export function clean_whitespaceOnlyNodes(node, recursive = false) {
    const indexed_childNodes = [
        ...Array.from(node.childNodes).entries()
    ];
    for (const [index, childNode] of indexed_childNodes) {
        const isElementNode = childNode.nodeType === node.ELEMENT_NODE;
        const isTextNode = childNode.nodeType === node.TEXT_NODE;
        const isCommentNode = childNode.nodeType === node.COMMENT_NODE;
        const isWhitespaceOnlyTextNode = (isTextNode
            && childNode.nodeValue
            && !/\S/.test(childNode.nodeValue));
        if (isCommentNode
            || isWhitespaceOnlyTextNode) {
            node.removeChild(
            /* child= */ childNode);
        }
        else if (isElementNode
            && recursive) {
            clean_whitespaceOnlyNodes(
            /* node= */ childNode, 
            /* recursive= */ recursive);
        }
    }
}
export function clean_edgeWhitespace_in_textNodes(node, recursive = false) {
    const indexed_childNodes = [
        ...Array.from(node.childNodes).entries()
    ];
    for (const [index, elem] of indexed_childNodes) {
        const isTextNode = elem.nodeType == node.TEXT_NODE;
        if (isTextNode) {
            const raw_textContent = elem.textContent;
            if (raw_textContent) {
                elem.textContent = raw_textContent.trim();
            }
        }
        else if (recursive) {
            clean_edgeWhitespace_in_textNodes(
            /* node= */ elem, 
            /* recursive= */ recursive);
        }
    }
}
