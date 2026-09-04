function extractText(node) {
    if (node.type === "text") {
        return node.text;
    }

    if (node.content) {
        return node.content.map((child) => extractText(child)).join(" ");
    }

    return "";
}

export default extractText;
