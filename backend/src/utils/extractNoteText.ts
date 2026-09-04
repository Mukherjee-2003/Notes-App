import type { TipTapNode } from "../types/TipTap.js";

function extractTipTapNode(node: TipTapNode): string {
    if (node.type === "text") {
        return node.text || "";
    }

    if (node.content) {
        return node.content.map((child) => extractTipTapNode(child)).join(" ");
    }

    return "";
}

export default extractTipTapNode;
