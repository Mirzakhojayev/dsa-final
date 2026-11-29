// Starter code per problem and language (keys match the client's Language type).
//
// Every program has two parts:
//   1. The solution function/class the user fills in.
//   2. An input/output section that reads the test case from stdin (one JSON value
//      per line), calls the solution, and prints the result as JSON.
// Where the problem accepts any order, the I/O section sorts the result so it can
// be compared with the expected output exactly.
//
// Note: these are JS template literals, so the embedded code must not contain
// backticks or "${", and backslashes must be doubled.

// ============================================================ C++ helpers

const CPP_HEADER = `#include <bits/stdc++.h>
using namespace std;`;

const CPP_IO = "// ---------- Input / output (no need to change) ----------";

const CPP_PARSE_INT_ARRAY = `vector<int> parseIntArray(const string& s) {
    vector<int> out;
    string num;
    for (char c : s) {
        if (isdigit(c) || c == '-') num += c;
        else if (!num.empty()) { out.push_back(stoi(num)); num.clear(); }
    }
    if (!num.empty()) out.push_back(stoi(num));
    return out;
}`;

const CPP_PARSE_INT_MATRIX = `vector<vector<int>> parseIntMatrix(const string& s) {
    vector<vector<int>> out;
    size_t i = 1; // skip the outer '['
    while (true) {
        size_t open = s.find('[', i);
        if (open == string::npos) break;
        size_t close = s.find(']', open);
        out.push_back(parseIntArray(s.substr(open, close - open + 1)));
        i = close + 1;
    }
    return out;
}`;

const CPP_TO_JSON_ARRAY = `string toJson(const vector<int>& v) {
    string s = "[";
    for (size_t i = 0; i < v.size(); i++) {
        if (i) s += ",";
        s += to_string(v[i]);
    }
    return s + "]";
}`;

const CPP_TO_JSON_MATRIX = `string toJson(const vector<vector<int>>& m) {
    string s = "[";
    for (size_t i = 0; i < m.size(); i++) {
        if (i) s += ",";
        s += toJson(m[i]);
    }
    return s + "]";
}`;

const CPP_LIST_NODE = `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};`;

const CPP_TREE_NODE = `struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};`;

// ============================================================ Java helpers

const JAVA_HEADER = `import java.util.*;
import java.io.*;`;

const JAVA_IO = "// ---------- Input / output (no need to change) ----------";

const JAVA_READER = "BufferedReader in = new BufferedReader(new InputStreamReader(System.in));";

const JAVA_PARSE_INT_ARRAY = `    static int[] parseIntArray(String s) {
        s = s.trim();
        s = s.substring(1, s.length() - 1).trim();
        if (s.isEmpty()) return new int[0];
        String[] parts = s.split(",");
        int[] out = new int[parts.length];
        for (int i = 0; i < parts.length; i++) out[i] = Integer.parseInt(parts[i].trim());
        return out;
    }`;

const JAVA_PARSE_INT_MATRIX = `    static int[][] parseIntMatrix(String s) {
        s = s.trim();
        s = s.substring(1, s.length() - 1);
        List<int[]> rows = new ArrayList<>();
        int i = 0;
        while ((i = s.indexOf('[', i)) != -1) {
            int j = s.indexOf(']', i);
            rows.add(parseIntArray(s.substring(i, j + 1)));
            i = j + 1;
        }
        return rows.toArray(new int[0][]);
    }`;

// ============================================================ Python / JS helpers

const PY_HEADER = `import json
import sys
from typing import List, Optional`;

const PY_IO = "# ---------- Input / output (no need to change) ----------";

const JS_IO = "// ---------- Input / output (no need to change) ----------";

const JS_READ_LINES = `const lines = require("fs").readFileSync(0, "utf8").split("\\n");`;

// ============================================================ Problems

module.exports = {
  // ------------------------------------------------------------ 1. Two Sum
  "two-sum": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        return {};
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

${CPP_TO_JSON_ARRAY}

int main() {
    string line;
    getline(cin, line);
    vector<int> nums = parseIntArray(line);
    getline(cin, line);
    int target = stoi(line);

    vector<int> result = Solution().twoSum(nums, target);
    sort(result.begin(), result.end());
    cout << toJson(result) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def two_sum(nums: List[int], target: int) -> List[int]:
    # Write your solution here
    return []


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    nums = json.loads(lines[0])
    target = json.loads(lines[1])
    print(json.dumps(sorted(two_sum(nums, target))))
`,
    JavaScript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Write your solution here
  return [];
}

${JS_IO}
${JS_READ_LINES}
const nums = JSON.parse(lines[0]);
const target = JSON.parse(lines[1]);
console.log(JSON.stringify(twoSum(nums, target).sort((a, b) => a - b)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[0];
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[] nums = parseIntArray(in.readLine());
        int target = Integer.parseInt(in.readLine().trim());

        int[] result = new Solution().twoSum(nums, target);
        Arrays.sort(result);
        System.out.println(Arrays.toString(result));
    }
}
`,
  },

  // ------------------------------------------------------------ 2. Reverse Linked List
  "reverse-linked-list": {
    Cpp: `${CPP_HEADER}

${CPP_LIST_NODE}

class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        // Write your solution here
        return head;
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

${CPP_TO_JSON_ARRAY}

ListNode* buildList(const vector<int>& values) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int v : values) { tail->next = new ListNode(v); tail = tail->next; }
    return dummy.next;
}

vector<int> listToVector(ListNode* head) {
    vector<int> out;
    while (head && out.size() < 100000) { out.push_back(head->val); head = head->next; }
    return out;
}

int main() {
    string line;
    getline(cin, line);
    ListNode* head = buildList(parseIntArray(line));

    ListNode* result = Solution().reverseList(head);
    cout << toJson(listToVector(result)) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    # Write your solution here
    return head


${PY_IO}
def build_list(values: List[int]) -> Optional[ListNode]:
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def list_to_array(head: Optional[ListNode]) -> List[int]:
    out = []
    while head and len(out) < 100000:
        out.append(head.val)
        head = head.next
    return out


if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    head = build_list(json.loads(lines[0]))
    print(json.dumps(list_to_array(reverse_list(head))))
`,
    JavaScript: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * @param {ListNode | null} head
 * @return {ListNode | null}
 */
function reverseList(head) {
  // Write your solution here
  return head;
}

${JS_IO}
function buildList(values) {
  const dummy = new ListNode();
  let tail = dummy;
  for (const v of values) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const out = [];
  while (head && out.length < 100000) {
    out.push(head.val);
    head = head.next;
  }
  return out;
}

${JS_READ_LINES}
const head = buildList(JSON.parse(lines[0]));
console.log(JSON.stringify(listToArray(reverseList(head))));
`,
    Java: `${JAVA_HEADER}

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

class Solution {
    public ListNode reverseList(ListNode head) {
        // Write your solution here
        return head;
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int v : values) { tail.next = new ListNode(v); tail = tail.next; }
        return dummy.next;
    }

    static List<Integer> listToArray(ListNode head) {
        List<Integer> out = new ArrayList<>();
        while (head != null && out.size() < 100000) { out.add(head.val); head = head.next; }
        return out;
    }

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        ListNode head = buildList(parseIntArray(in.readLine()));

        ListNode result = new Solution().reverseList(head);
        System.out.println(listToArray(result));
    }
}
`,
  },

  // ------------------------------------------------------------ 3. Jump Game
  "jump-game": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    bool canJump(vector<int>& nums) {
        // Write your solution here
        return false;
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

int main() {
    string line;
    getline(cin, line);
    vector<int> nums = parseIntArray(line);

    bool result = Solution().canJump(nums);
    cout << (result ? "true" : "false") << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def can_jump(nums: List[int]) -> bool:
    # Write your solution here
    return False


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    nums = json.loads(lines[0])
    print(json.dumps(can_jump(nums)))
`,
    JavaScript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canJump(nums) {
  // Write your solution here
  return false;
}

${JS_IO}
${JS_READ_LINES}
const nums = JSON.parse(lines[0]);
console.log(JSON.stringify(canJump(nums)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public boolean canJump(int[] nums) {
        // Write your solution here
        return false;
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[] nums = parseIntArray(in.readLine());

        System.out.println(new Solution().canJump(nums));
    }
}
`,
  },

  // ------------------------------------------------------------ 4. Valid Parentheses
  "valid-parentheses": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    bool isValid(string s) {
        // Write your solution here
        return false;
    }
};

${CPP_IO}
int main() {
    string line;
    getline(cin, line);
    string s = line.substr(1, line.size() - 2); // remove the surrounding quotes

    bool result = Solution().isValid(s);
    cout << (result ? "true" : "false") << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def is_valid(s: str) -> bool:
    # Write your solution here
    return False


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    s = json.loads(lines[0])
    print(json.dumps(is_valid(s)))
`,
    JavaScript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Write your solution here
  return false;
}

${JS_IO}
${JS_READ_LINES}
const s = JSON.parse(lines[0]);
console.log(JSON.stringify(isValid(s)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}

${JAVA_IO}
public class Main {
    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        String line = in.readLine().trim();
        String s = line.substring(1, line.length() - 1); // remove the surrounding quotes

        System.out.println(new Solution().isValid(s));
    }
}
`,
  },

  // ------------------------------------------------------------ 5. Search a 2D Matrix
  "search-a-2d-matrix": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        // Write your solution here
        return false;
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

${CPP_PARSE_INT_MATRIX}

int main() {
    string line;
    getline(cin, line);
    vector<vector<int>> matrix = parseIntMatrix(line);
    getline(cin, line);
    int target = stoi(line);

    bool result = Solution().searchMatrix(matrix, target);
    cout << (result ? "true" : "false") << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def search_matrix(matrix: List[List[int]], target: int) -> bool:
    # Write your solution here
    return False


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    matrix = json.loads(lines[0])
    target = json.loads(lines[1])
    print(json.dumps(search_matrix(matrix, target)))
`,
    JavaScript: `/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
function searchMatrix(matrix, target) {
  // Write your solution here
  return false;
}

${JS_IO}
${JS_READ_LINES}
const matrix = JSON.parse(lines[0]);
const target = JSON.parse(lines[1]);
console.log(JSON.stringify(searchMatrix(matrix, target)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        // Write your solution here
        return false;
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

${JAVA_PARSE_INT_MATRIX}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[][] matrix = parseIntMatrix(in.readLine());
        int target = Integer.parseInt(in.readLine().trim());

        System.out.println(new Solution().searchMatrix(matrix, target));
    }
}
`,
  },

  // ------------------------------------------------------------ 6. Container With Most Water
  "container-with-most-water": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    int maxArea(vector<int>& height) {
        // Write your solution here
        return 0;
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

int main() {
    string line;
    getline(cin, line);
    vector<int> height = parseIntArray(line);

    cout << Solution().maxArea(height) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def max_area(height: List[int]) -> int:
    # Write your solution here
    return 0


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    height = json.loads(lines[0])
    print(json.dumps(max_area(height)))
`,
    JavaScript: `/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  // Write your solution here
  return 0;
}

${JS_IO}
${JS_READ_LINES}
const height = JSON.parse(lines[0]);
console.log(JSON.stringify(maxArea(height)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public int maxArea(int[] height) {
        // Write your solution here
        return 0;
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[] height = parseIntArray(in.readLine());

        System.out.println(new Solution().maxArea(height));
    }
}
`,
  },

  // ------------------------------------------------------------ 7. Merge Intervals
  "merge-intervals": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        // Write your solution here
        return {};
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

${CPP_PARSE_INT_MATRIX}

${CPP_TO_JSON_ARRAY}

${CPP_TO_JSON_MATRIX}

int main() {
    string line;
    getline(cin, line);
    vector<vector<int>> intervals = parseIntMatrix(line);

    vector<vector<int>> result = Solution().merge(intervals);
    sort(result.begin(), result.end()); // any order is accepted
    cout << toJson(result) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def merge(intervals: List[List[int]]) -> List[List[int]]:
    # Write your solution here
    return []


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    intervals = json.loads(lines[0])
    print(json.dumps(sorted(merge(intervals))))  # any order is accepted
`,
    JavaScript: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
  // Write your solution here
  return [];
}

${JS_IO}
${JS_READ_LINES}
const intervals = JSON.parse(lines[0]);
const result = merge(intervals).sort((a, b) => a[0] - b[0] || a[1] - b[1]); // any order is accepted
console.log(JSON.stringify(result));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public int[][] merge(int[][] intervals) {
        // Write your solution here
        return new int[0][];
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

${JAVA_PARSE_INT_MATRIX}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[][] intervals = parseIntMatrix(in.readLine());

        int[][] result = new Solution().merge(intervals);
        // any order is accepted
        Arrays.sort(result, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        System.out.println(Arrays.deepToString(result));
    }
}
`,
  },

  // ------------------------------------------------------------ 8. Maximum Depth of Binary Tree
  "maximum-depth-of-binary-tree": {
    Cpp: `${CPP_HEADER}

${CPP_TREE_NODE}

class Solution {
public:
    int maxDepth(TreeNode* root) {
        // Write your solution here
        return 0;
    }
};

${CPP_IO}
// Splits "[3,9,null]" into {"3", "9", "null"}.
vector<string> parseTokens(const string& s) {
    vector<string> out;
    string cur;
    for (char c : s) {
        if (c == '[' || c == ']' || c == ' ') continue;
        if (c == ',') { out.push_back(cur); cur.clear(); }
        else cur += c;
    }
    if (!cur.empty()) out.push_back(cur);
    return out;
}

// Builds a tree from level-order values, "null" = no node.
TreeNode* buildTree(const vector<string>& tokens) {
    if (tokens.empty() || tokens[0] == "null") return nullptr;
    TreeNode* root = new TreeNode(stoi(tokens[0]));
    queue<TreeNode*> q;
    q.push(root);
    size_t i = 1;
    while (!q.empty() && i < tokens.size()) {
        TreeNode* node = q.front();
        q.pop();
        if (i < tokens.size() && tokens[i] != "null") {
            node->left = new TreeNode(stoi(tokens[i]));
            q.push(node->left);
        }
        i++;
        if (i < tokens.size() && tokens[i] != "null") {
            node->right = new TreeNode(stoi(tokens[i]));
            q.push(node->right);
        }
        i++;
    }
    return root;
}

int main() {
    string line;
    getline(cin, line);
    TreeNode* root = buildTree(parseTokens(line));

    cout << Solution().maxDepth(root) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}
from collections import deque


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: Optional[TreeNode]) -> int:
    # Write your solution here
    return 0


${PY_IO}
def build_tree(values: List[Optional[int]]) -> Optional[TreeNode]:
    """Builds a tree from level-order values, None = no node."""
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root


if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    root = build_tree(json.loads(lines[0]))
    print(json.dumps(max_depth(root)))
`,
    JavaScript: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * @param {TreeNode | null} root
 * @return {number}
 */
function maxDepth(root) {
  // Write your solution here
  return 0;
}

${JS_IO}
// Builds a tree from level-order values, null = no node.
function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let head = 0;
  let i = 1;
  while (head < queue.length && i < values.length) {
    const node = queue[head++];
    if (i < values.length && values[i] !== null) {
      node.left = new TreeNode(values[i]);
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null) {
      node.right = new TreeNode(values[i]);
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

${JS_READ_LINES}
const root = buildTree(JSON.parse(lines[0]));
console.log(JSON.stringify(maxDepth(root)));
`,
    Java: `${JAVA_HEADER}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode(int val) { this.val = val; }
}

class Solution {
    public int maxDepth(TreeNode root) {
        // Write your solution here
        return 0;
    }
}

${JAVA_IO}
public class Main {
    // Splits "[3,9,null]" into {"3", "9", "null"}.
    static String[] parseTokens(String s) {
        s = s.trim();
        s = s.substring(1, s.length() - 1).trim();
        if (s.isEmpty()) return new String[0];
        String[] parts = s.split(",");
        for (int i = 0; i < parts.length; i++) parts[i] = parts[i].trim();
        return parts;
    }

    // Builds a tree from level-order values, "null" = no node.
    static TreeNode buildTree(String[] tokens) {
        if (tokens.length == 0 || tokens[0].equals("null")) return null;
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Deque<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        int i = 1;
        while (!queue.isEmpty() && i < tokens.length) {
            TreeNode node = queue.poll();
            if (i < tokens.length && !tokens[i].equals("null")) {
                node.left = new TreeNode(Integer.parseInt(tokens[i]));
                queue.add(node.left);
            }
            i++;
            if (i < tokens.length && !tokens[i].equals("null")) {
                node.right = new TreeNode(Integer.parseInt(tokens[i]));
                queue.add(node.right);
            }
            i++;
        }
        return root;
    }

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        TreeNode root = buildTree(parseTokens(in.readLine()));

        System.out.println(new Solution().maxDepth(root));
    }
}
`,
  },

  // ------------------------------------------------------------ 9. Best Time to Buy and Sell Stock
  "best-time-to-buy-and-sell-stock": {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // Write your solution here
        return 0;
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

int main() {
    string line;
    getline(cin, line);
    vector<int> prices = parseIntArray(line);

    cout << Solution().maxProfit(prices) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def max_profit(prices: List[int]) -> int:
    # Write your solution here
    return 0


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    prices = json.loads(lines[0])
    print(json.dumps(max_profit(prices)))
`,
    JavaScript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  // Write your solution here
  return 0;
}

${JS_IO}
${JS_READ_LINES}
const prices = JSON.parse(lines[0]);
console.log(JSON.stringify(maxProfit(prices)));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public int maxProfit(int[] prices) {
        // Write your solution here
        return 0;
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[] prices = parseIntArray(in.readLine());

        System.out.println(new Solution().maxProfit(prices));
    }
}
`,
  },

  // ------------------------------------------------------------ 10. Subsets
  subsets: {
    Cpp: `${CPP_HEADER}

class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        // Write your solution here
        return {};
    }
};

${CPP_IO}
${CPP_PARSE_INT_ARRAY}

${CPP_TO_JSON_ARRAY}

${CPP_TO_JSON_MATRIX}

int main() {
    string line;
    getline(cin, line);
    vector<int> nums = parseIntArray(line);

    vector<vector<int>> result = Solution().subsets(nums);
    // Any order is accepted: sort each subset, then by size, then by values.
    for (auto& s : result) sort(s.begin(), s.end());
    sort(result.begin(), result.end(), [](const vector<int>& a, const vector<int>& b) {
        if (a.size() != b.size()) return a.size() < b.size();
        return a < b;
    });
    cout << toJson(result) << endl;
    return 0;
}
`,
    Python: `${PY_HEADER}


def subsets(nums: List[int]) -> List[List[int]]:
    # Write your solution here
    return []


${PY_IO}
if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    nums = json.loads(lines[0])
    # Any order is accepted: sort each subset, then by size, then by values.
    result = sorted((sorted(s) for s in subsets(nums)), key=lambda s: (len(s), s))
    print(json.dumps(result))
`,
    JavaScript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function subsets(nums) {
  // Write your solution here
  return [];
}

${JS_IO}
function compareArrays(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

${JS_READ_LINES}
const nums = JSON.parse(lines[0]);
// Any order is accepted: sort each subset, then by size, then by values.
const result = subsets(nums)
  .map((s) => [...s].sort((a, b) => a - b))
  .sort((a, b) => a.length - b.length || compareArrays(a, b));
console.log(JSON.stringify(result));
`,
    Java: `${JAVA_HEADER}

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        // Write your solution here
        return new ArrayList<>();
    }
}

${JAVA_IO}
public class Main {
${JAVA_PARSE_INT_ARRAY}

    public static void main(String[] args) throws IOException {
        ${JAVA_READER}
        int[] nums = parseIntArray(in.readLine());

        // Any order is accepted: sort each subset, then by size, then by values.
        List<List<Integer>> result = new ArrayList<>();
        for (List<Integer> s : new Solution().subsets(nums)) {
            List<Integer> copy = new ArrayList<>(s);
            Collections.sort(copy);
            result.add(copy);
        }
        result.sort((a, b) -> {
            if (a.size() != b.size()) return Integer.compare(a.size(), b.size());
            for (int i = 0; i < a.size(); i++) {
                int c = Integer.compare(a.get(i), b.get(i));
                if (c != 0) return c;
            }
            return 0;
        });
        System.out.println(result);
    }
}
`,
  },
};
