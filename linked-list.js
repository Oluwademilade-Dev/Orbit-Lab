const nodes = [...document.querySelectorAll(".linked-node")];
const nextButton = document.querySelector("#nextNode");
const resetButton = document.querySelector("#resetTraversal");
const positionLabel = document.querySelector("#nodePosition");
const status = document.querySelector("#traversalStatus");
const nullNode = document.querySelector(".linked-null");
const arrows = [...document.querySelectorAll(".linked-arrow")];
const languageSelect = document.querySelector("#language");
const codeExample = document.querySelector("#codeExample");
let currentNode = 0;

const values = [12, 24, 31, 48];

function showNode(index) {
  currentNode = index;
  nodes.forEach((node, nodeIndex) => {
    const selected = nodeIndex === index;
    node.classList.toggle("is-current", selected);
    node.setAttribute("aria-pressed", String(selected));
    node.setAttribute("aria-label", `Node ${nodeIndex + 1}, value ${values[nodeIndex]}${selected ? ", current node" : ""}`);
  });
  const activeLink = index === -1 ? values.length - 1 : index;
  arrows.forEach((arrow) => {
    arrow.classList.toggle("is-active", Number(arrow.dataset.link) === activeLink);
  });
  nullNode.classList.toggle("is-current", index === -1);

  if (index === -1) {
    positionLabel.textContent = "END";
    status.textContent = "The last node points to null. The traversal has reached the end of the list.";
    nextButton.disabled = true;
    return;
  }

  positionLabel.textContent = String(index + 1);
  status.textContent = index === values.length - 1
    ? `Node ${index + 1} contains ${values[index]}. Its next link points to null.`
    : `Node ${index + 1} contains ${values[index]}. Its next link points to ${values[index + 1]}.`;
  nextButton.disabled = false;
}

nodes.forEach((node, index) => {
  node.addEventListener("click", () => showNode(index));
});

nextButton.addEventListener("click", () => {
  showNode(currentNode === values.length - 1 ? -1 : currentNode + 1);
});

resetButton.addEventListener("click", () => showNode(0));

const examples = {
  python: `class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, value):\n        node = Node(value)\n        if self.head is None:\n            self.head = node\n            return\n\n        current = self.head\n        while current.next is not None:\n            current = current.next\n        current.next = node`,
  java: `class Node {\n    int value;\n    Node next;\n\n    Node(int value) {\n        this.value = value;\n        this.next = null;\n    }\n}\n\nclass LinkedList {\n    private Node head;\n\n    void append(int value) {\n        Node node = new Node(value);\n        if (head == null) {\n            head = node;\n            return;\n        }\n\n        Node current = head;\n        while (current.next != null) {\n            current = current.next;\n        }\n        current.next = node;\n    }\n}`,
  cpp: `struct Node {\n    int value;\n    Node* next;\n\n    Node(int value) : value(value), next(nullptr) {}\n};\n\nclass LinkedList {\n    Node* head = nullptr;\n\npublic:\n    void append(int value) {\n        Node* node = new Node(value);\n        if (head == nullptr) {\n            head = node;\n            return;\n        }\n\n        Node* current = head;\n        while (current->next != nullptr) {\n            current = current->next;\n        }\n        current->next = node;\n    }\n};`,
};

function renderCode() {
  const source = examples[languageSelect.value];
  const tokenPattern = /#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b[A-Za-z_]\w*\b|\b\d+\b/g;
  const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
  const classForToken = (token, start) => {
    if (token.startsWith("\"") || token.startsWith("'")) return "string";
    if (token.startsWith("#") || token.startsWith("//")) return "comment";
    if (/^\d+$/.test(token)) return "number";
    if (/^(int|void|struct|Node|LinkedList)$/.test(token)) return "type";
    if (/^(class|def|if|else|while|return|public|private|new|is|not)$/.test(token)) return "keyword";
    if (/^(None|null|nullptr|true|false|this)$/.test(token)) return "constant";
    if (/^\s*\(/.test(source.slice(start + token.length))) return "function";
    return "plain";
  };

  let html = "";
  let cursor = 0;
  for (const match of source.matchAll(tokenPattern)) {
    const token = match[0];
    const start = match.index;
    html += escapeHtml(source.slice(cursor, start));
    html += `<span class="syntax-${classForToken(token, start)}">${escapeHtml(token)}</span>`;
    cursor = start + token.length;
  }
  codeExample.innerHTML = html + escapeHtml(source.slice(cursor));
}

languageSelect.addEventListener("change", renderCode);
renderCode();
showNode(0);
