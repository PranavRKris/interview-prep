/* Deep DSA pattern library. Each pattern is a full mental model, not a recipe.
   Consumed by dsa-patterns.html. group = filter bucket. */
window.PATTERNS = [
  {
    id: "hashing", group: "arrays", title: "Hashing & the complement trick",
    trigger: "You catch yourself about to write a nested loop to find a pair, a duplicate, a frequency, or \"have I seen this before?\"",
    idea: "A hash map is <em>memory of the useful past</em>. Instead of re-scanning everything you've seen, you store exactly the fact you'll need later and look it up in O(1). Two Sum is the archetype: at index i, the only thing that matters from the past is whether <code class='inline'>target - nums[i]</code> already appeared.",
    why: [
      "Brute force is O(n²) because it has <strong>no memory</strong> — every element re-asks \"is my partner anywhere?\" against the whole array.",
      "The map converts \"search all previous values\" into \"one lookup of the single value I care about.\"",
      "Store the <em>complement relationship</em>, not the raw data: for Two Sum you store value→index so a future element can find you.",
      "This is why order matters: you check-then-insert so you never pair an element with itself."
    ],
    template: [
      "def two_sum(nums, target):",
      "    seen = {}                 # value -> index",
      "    for i, x in enumerate(nums):",
      "        need = target - x",
      "        if need in seen:      # check BEFORE insert",
      "            return [seen[need], i]",
      "        seen[x] = i",
      "    return []"
    ],
    example: "nums=[2,7,11], target=9. i=0: need 7, not seen, store {2:0}. i=1: need 2, it's in seen → return [0,1]. One pass, no pair ever compared twice.",
    mistakes: [
      "Inserting before checking → an element pairs with itself.",
      "Using a set when you actually need the index (use a dict).",
      "Forgetting duplicates: for counting, use <code class='inline'>collections.Counter</code>; for \"first unique,\" a dict preserves insertion order in Python."
    ],
    stick: "Re-derive it by asking \"what is the one fact from the past that lets me answer in O(1)?\" Then solve Two Sum → 3Sum → Subarray Sum Equals K (map of prefix sums) → Group Anagrams. After each, say one sentence: what changed about the key you store.",
    drills: [
      { n: "Two Sum", u: "https://leetcode.com/problems/two-sum/" },
      { n: "Contains Duplicate", u: "https://leetcode.com/problems/contains-duplicate/" },
      { n: "Group Anagrams", u: "https://leetcode.com/problems/group-anagrams/" },
      { n: "Subarray Sum Equals K", u: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { n: "Longest Consecutive Sequence", u: "https://leetcode.com/problems/longest-consecutive-sequence/" }
    ]
  },
  {
    id: "two-pointers", group: "arrays", title: "Two pointers",
    trigger: "The array is <strong>sorted</strong> (or you can sort it), or you need to compare/partition from two ends, or remove/dedupe in place.",
    idea: "Sorted order gives you a monotonic guarantee: moving a pointer changes the value in a known direction. That lets one comparison eliminate a whole set of impossibilities at once, collapsing an O(n²) search to O(n).",
    why: [
      "On a sorted array, if <code class='inline'>a[lo] + a[hi]</code> is too big, <em>every</em> pair using <code class='inline'>a[hi]</code> is too big — so you can discard all of them by moving <code class='inline'>hi</code> left.",
      "That single move is the payoff: you're not skipping randomly, you're using the sort invariant to prune.",
      "Same-direction (slow/fast) pointers maintain a boundary — e.g. \"everything left of slow is the compacted result.\"",
      "The reason it's O(n): each pointer only ever moves one direction, at most n steps total."
    ],
    template: [
      "def pair_sum_sorted(a, target):",
      "    lo, hi = 0, len(a) - 1",
      "    while lo < hi:",
      "        s = a[lo] + a[hi]",
      "        if s == target: return (lo, hi)",
      "        if s < target:  lo += 1   # need bigger  -> move left ptr up",
      "        else:           hi -= 1   # need smaller -> move right ptr down",
      "    return None"
    ],
    example: "a=[1,3,4,6,8], target=10. lo=0/hi=4 → 1+8=9<10, lo→1. 3+8=11>10, hi→3. 3+6=9<10, lo→2. 4+6=10 ✓. Never touched the full O(n²) pair space.",
    mistakes: [
      "Using two pointers on unsorted data where the monotonic argument doesn't hold.",
      "Off-by-one in the <code class='inline'>while lo < hi</code> bound (use &lt; not ≤ when the two must differ).",
      "In 3Sum, forgetting to skip duplicate values after finding a triple → duplicate answers."
    ],
    stick: "Always state the invariant out loud: \"moving this pointer makes the sum go ___.\" If you can't say which direction, two pointers isn't the tool. Drill the sorted-pair family, then the same-direction family (remove duplicates) — notice they feel different but share the \"one direction only\" property.",
    drills: [
      { n: "Two Sum II (sorted)", u: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
      { n: "3Sum", u: "https://leetcode.com/problems/3sum/" },
      { n: "Container With Most Water", u: "https://leetcode.com/problems/container-with-most-water/" },
      { n: "Trapping Rain Water", u: "https://leetcode.com/problems/trapping-rain-water/" },
      { n: "Remove Duplicates from Sorted Array", u: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" }
    ]
  },
  {
    id: "sliding-window", group: "arrays", title: "Sliding window",
    trigger: "You want the best/shortest/longest <strong>contiguous</strong> subarray or substring satisfying a condition — and re-checking every window from scratch smells like O(n²).",
    idea: "Maintain a window [left, right] plus a running summary (sum, count map, distinct count). Expand right to add information; when the window breaks its rule, shrink left to repair it. Each element enters and leaves the window at most once → O(n).",
    why: [
      "It only works when <strong>removing from the left can restore validity</strong> — i.e. the condition is monotonic as the window grows/shrinks.",
      "The invariant <em>is</em> the whole solution: \"at most k distinct,\" \"sum ≤ target,\" \"no repeated char,\" \"≤ k replacements.\"",
      "Nested-looking loops are still linear because left never moves backward — total pointer movement is bounded by 2n.",
      "Fixed-size windows are the easy case: slide by adding the new element and removing the one that fell off."
    ],
    template: [
      "def longest_valid(s):",
      "    from collections import defaultdict",
      "    count, left, best = defaultdict(int), 0, 0",
      "    for right, ch in enumerate(s):",
      "        count[ch] += 1                 # expand",
      "        while window_invalid(count):   # repair",
      "            count[s[left]] -= 1",
      "            if count[s[left]] == 0: del count[s[left]]",
      "            left += 1",
      "        best = max(best, right - left + 1)",
      "    return best"
    ],
    example: "\"Longest substring without repeat\" on \"abcabcbb\": window grows a,b,c; at the next 'a' it's a repeat, so shrink left past the old 'a'. The window is always the longest valid string ending at right.",
    mistakes: [
      "Shrinking with an <code class='inline'>if</code> when you need a <code class='inline'>while</code> (one removal may not be enough).",
      "Updating the answer at the wrong time (update after the window is valid, not during shrink).",
      "Trying to use it on non-contiguous problems — that's usually two-pointers-on-sorted or DP instead."
    ],
    stick: "Write the invalid() predicate first, in words, before any code. Then the window logic writes itself. Drill min-window and \"at most k\" problems — they force the shrink loop to actually run.",
    drills: [
      { n: "Longest Substring Without Repeating Characters", u: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { n: "Minimum Window Substring", u: "https://leetcode.com/problems/minimum-window-substring/" },
      { n: "Permutation in String", u: "https://leetcode.com/problems/permutation-in-string/" },
      { n: "Longest Repeating Character Replacement", u: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
      { n: "Sliding Window Maximum", u: "https://leetcode.com/problems/sliding-window-maximum/" }
    ]
  },
  {
    id: "prefix-sum", group: "arrays", title: "Prefix sums & difference arrays",
    trigger: "Many range-sum / range-update queries, or \"count subarrays with sum = k,\" or you keep recomputing overlapping totals.",
    idea: "Precompute cumulative totals once so any range answer becomes a single subtraction. <code class='inline'>sum(i..j) = pre[j+1] - pre[i]</code>. Combine with a hash map and \"count subarrays summing to k\" turns into the complement trick on prefix sums.",
    why: [
      "The overlap between neighboring ranges is exactly what you're recomputing — prefix sums pay for it once, up front.",
      "For subarray-sum-equals-k: a subarray (i..j] sums to k iff <code class='inline'>pre[j] - pre[i] = k</code>, i.e. <code class='inline'>pre[i] = pre[j] - k</code> — a value you look up in a map.",
      "Difference arrays are the inverse: to add v across many ranges, mark +v at start and −v after end, then prefix-sum once at the finish."
    ],
    template: [
      "# count subarrays summing to k",
      "from collections import defaultdict",
      "def subarray_sum(nums, k):",
      "    seen = defaultdict(int); seen[0] = 1",
      "    run = ans = 0",
      "    for x in nums:",
      "        run += x",
      "        ans += seen[run - k]   # how many prefixes make (run - pre)=k",
      "        seen[run] += 1",
      "    return ans"
    ],
    example: "nums=[1,1,1], k=2. running sums 1,2,3; seen starts {0:1}. At run=2, run-k=0 seen once → +1. At run=3, run-k=1 seen once → +1. Answer 2.",
    mistakes: [
      "Forgetting to seed <code class='inline'>seen[0]=1</code> (accounts for prefixes that start at index 0).",
      "Off-by-one between 0-indexed prefix arrays and inclusive/exclusive ranges — pick one convention and write it down.",
      "Using difference arrays but forgetting the final prefix-sum pass."
    ],
    stick: "Say it as \"range answer = big prefix − small prefix.\" Then connect subarray-sum-k back to the hashing page — it's literally the complement trick again. That cross-link is what makes it stick.",
    drills: [
      { n: "Subarray Sum Equals K", u: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { n: "Range Sum Query - Immutable", u: "https://leetcode.com/problems/range-sum-query-immutable/" },
      { n: "Product of Array Except Self", u: "https://leetcode.com/problems/product-of-array-except-self/" },
      { n: "Corporate Flight Bookings (diff array)", u: "https://leetcode.com/problems/corporate-flight-bookings/" }
    ]
  },
  {
    id: "binary-search", group: "search", title: "Binary search (incl. on the answer)",
    trigger: "Sorted array lookup — OR the killer signal: \"minimum/maximum value that still works,\" where feasibility is monotonic (if x works, everything bigger works).",
    idea: "Binary search isn't about arrays; it's about a <strong>monotonic predicate</strong>. Classic search asks \"is target here?\"; binary-search-on-answer asks \"is candidate x feasible?\" and hunts the boundary between fail and pass. The real work is writing <code class='inline'>can(x)</code>.",
    why: [
      "Each step discards half the space because the predicate is monotone: fail…fail…fail | pass…pass…pass has exactly one boundary.",
      "If increasing the candidate never flips pass→fail, you can binary search the candidate space directly.",
      "Common disguises: minimum eating speed, ship capacity in D days, smallest largest-sum split, minimum days — all \"smallest x with can(x) true.\""
    ],
    template: [
      "def min_feasible(lo, hi, can):",
      "    while lo < hi:",
      "        mid = (lo + hi) // 2",
      "        if can(mid): hi = mid      # mid works, maybe smaller does too",
      "        else:        lo = mid + 1  # mid too small",
      "    return lo                      # first x where can(x) is True"
    ],
    example: "Koko bananas: can(speed) = \"finishes all piles in ≤ h hours?\" — monotone in speed. Binary search speed from 1..max(pile). The array is never searched; the answer is.",
    mistakes: [
      "Infinite loop from <code class='inline'>lo = mid</code> instead of <code class='inline'>mid+1</code> — always advance one side.",
      "Wrong boundary template for \"last true\" vs \"first true\" — keep two memorized shapes and pick deliberately.",
      "Not proving monotonicity first — if the predicate isn't monotone, binary search is invalid."
    ],
    stick: "Before coding, write one line: \"can(x) is True when ___, and it's monotone because increasing x ___.\" If you can't, stop. Drill the answer-space family until the disguise is obvious.",
    drills: [
      { n: "Binary Search", u: "https://leetcode.com/problems/binary-search/" },
      { n: "Koko Eating Bananas", u: "https://leetcode.com/problems/koko-eating-bananas/" },
      { n: "Capacity To Ship Packages Within D Days", u: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" },
      { n: "Split Array Largest Sum", u: "https://leetcode.com/problems/split-array-largest-sum/" },
      { n: "Find Minimum in Rotated Sorted Array", u: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" }
    ]
  },
  {
    id: "monotonic-stack", group: "linear", title: "Monotonic stack",
    trigger: "\"Next greater / previous smaller element,\" spans, or histogram-style problems where each element is waiting for the first later element that beats it.",
    idea: "Keep a stack whose values are monotonic (increasing or decreasing). When a new element breaks the order, popping resolves elements whose answer is \"this new element.\" Each item is pushed and popped once → O(n).",
    why: [
      "The stack holds exactly the elements still <em>waiting</em> for their next-greater; anything already resolved is gone.",
      "The monotonic invariant guarantees that when you pop, the popped element's answer is the current element — no re-search needed.",
      "Amortized O(n): every element is pushed once and popped at most once, even though it looks nested."
    ],
    template: [
      "def next_greater(nums):",
      "    res = [-1] * len(nums)",
      "    stack = []                 # indices, values decreasing",
      "    for i, x in enumerate(nums):",
      "        while stack and nums[stack[-1]] < x:",
      "            res[stack.pop()] = x   # x is the answer for that index",
      "        stack.append(i)",
      "    return res"
    ],
    example: "nums=[2,1,3]. push 0(=2). i=1 val1 < 2, push 1. i=2 val3: pop 1 (ans 3), pop 0 (ans 3). res=[3,3,-1].",
    mistakes: [
      "Storing values when you need indices (for distances/spans, store indices).",
      "Wrong comparison direction (&lt; vs &gt;) — decide increasing vs decreasing from what you're resolving.",
      "Forgetting leftover stack entries have the default answer (−1 / no next greater)."
    ],
    stick: "Narrate: \"the stack is everyone still waiting.\" Solve Daily Temperatures, then Largest Rectangle in Histogram — the histogram one is the same idea with a sentinel, and it's a rite of passage.",
    drills: [
      { n: "Daily Temperatures", u: "https://leetcode.com/problems/daily-temperatures/" },
      { n: "Next Greater Element II", u: "https://leetcode.com/problems/next-greater-element-ii/" },
      { n: "Largest Rectangle in Histogram", u: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
      { n: "Trapping Rain Water", u: "https://leetcode.com/problems/trapping-rain-water/" }
    ]
  },
  {
    id: "linked-list", group: "linear", title: "Linked lists (fast/slow, reversal)",
    trigger: "Cycle detection, finding the middle, reversing, or merging — anything where you can't index and must manipulate pointers.",
    idea: "Two techniques carry most problems: fast/slow pointers (tortoise & hare) for cycles and midpoints, and in-place reversal by rewiring <code class='inline'>next</code> pointers. A dummy head node removes almost all edge-case pain.",
    why: [
      "Fast moves 2×, slow moves 1×: if there's a cycle they must meet; when fast hits the end, slow is at the middle.",
      "Reversal works because you save <code class='inline'>next</code> before you overwrite it — three-pointer dance: prev, cur, nxt.",
      "A dummy node means the \"head might change\" case (delete/insert at front) needs no special branch."
    ],
    template: [
      "def reverse(head):",
      "    prev = None",
      "    cur = head",
      "    while cur:",
      "        nxt = cur.next   # save",
      "        cur.next = prev  # rewire",
      "        prev = cur       # advance",
      "        cur = nxt",
      "    return prev          # new head"
    ],
    example: "1→2→3: cur=1,prev=None → 1.next=None; cur=2 → 2.next=1; cur=3 → 3.next=2. Return 3 → 3→2→1.",
    mistakes: [
      "Overwriting <code class='inline'>cur.next</code> before saving it (you lose the rest of the list).",
      "Not using a dummy head for problems that may delete/replace the head.",
      "For cycle <em>start</em>, forgetting the second phase (reset one pointer to head, advance both by 1)."
    ],
    stick: "Draw the boxes and arrows for a 3-node list and physically re-point them with your finger. Muscle memory beats memorization here. Drill reverse variants and fast/slow variants back to back.",
    drills: [
      { n: "Reverse Linked List", u: "https://leetcode.com/problems/reverse-linked-list/" },
      { n: "Linked List Cycle", u: "https://leetcode.com/problems/linked-list-cycle/" },
      { n: "Middle of the Linked List", u: "https://leetcode.com/problems/middle-of-the-linked-list/" },
      { n: "Merge Two Sorted Lists", u: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { n: "Reorder List", u: "https://leetcode.com/problems/reorder-list/" }
    ]
  },
  {
    id: "trees", group: "trees", title: "Trees: DFS / BFS / BST",
    trigger: "Anything hierarchical — decide by the question: subtree property → DFS; level/shortest → BFS; sorted operations → BST invariant.",
    idea: "Most tree problems are \"combine answers from children.\" DFS recursion mirrors the structure exactly: solve left, solve right, combine. BFS with a queue processes level by level. A BST's ordering (left &lt; node &lt; right) turns search/insert/kth into O(h).",
    why: [
      "Recursion works because a tree is self-similar: the whole problem is the node plus the same problem on each child.",
      "The return value of the recursion is your state — height, sum, is-balanced, or a (min,max) tuple to validate a BST.",
      "BFS finds shortest depth because it visits all depth-d nodes before any depth-(d+1) node.",
      "In-order traversal of a BST yields sorted order — that single fact solves validation, kth-smallest, and range queries."
    ],
    template: [
      "def depth(node):",
      "    if not node: return 0",
      "    return 1 + max(depth(node.left), depth(node.right))",
      "",
      "from collections import deque",
      "def bfs(root):",
      "    q = deque([root] if root else [])",
      "    while q:",
      "        for _ in range(len(q)):   # one full level",
      "            n = q.popleft()",
      "            for c in (n.left, n.right):",
      "                if c: q.append(c)"
    ],
    example: "Validate BST: recurse carrying (low, high) bounds; each node must satisfy low < val < high, and it tightens the bound for each child. A node valid \"locally\" can still break the global order — bounds catch that.",
    mistakes: [
      "Checking only node vs its direct children for BST validity (misses deep violations) — carry min/max bounds.",
      "Forgetting the <code class='inline'>for _ in range(len(q))</code> level boundary in BFS when levels matter.",
      "Deep recursion stack overflow on skewed trees — know the iterative form exists."
    ],
    stick: "For every tree problem ask \"what does each child return to me, and how do I combine it?\" Write that sentence first. Practice the three traversals until you can produce them from muscle memory.",
    drills: [
      { n: "Maximum Depth of Binary Tree", u: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { n: "Validate Binary Search Tree", u: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { n: "Binary Tree Level Order Traversal", u: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { n: "Lowest Common Ancestor of a BST", u: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { n: "Serialize and Deserialize Binary Tree", u: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
    ]
  },
  {
    id: "tries", group: "trees", title: "Tries (prefix trees)",
    trigger: "Many strings sharing prefixes — autocomplete, word search on a board, prefix queries, or \"add word / search word with wildcards.\"",
    idea: "A trie stores strings by their shared prefixes: each node is one character, paths spell words. Prefix queries become a walk down the tree, so lookups cost O(word length) regardless of how many words are stored.",
    why: [
      "Shared prefixes are stored once, so \"does any word start with 'app'?\" is a 3-step walk, not a scan of the dictionary.",
      "A boolean <code class='inline'>is_end</code> flag distinguishes a stored word from a mere prefix.",
      "It shines when combined with DFS (Word Search II) — you prune whole branches the moment the prefix leaves the trie."
    ],
    template: [
      "class Trie:",
      "    def __init__(self): self.root = {}",
      "    def add(self, w):",
      "        node = self.root",
      "        for c in w: node = node.setdefault(c, {})",
      "        node['#'] = True          # end-of-word marker",
      "    def starts_with(self, p):",
      "        node = self.root",
      "        for c in p:",
      "            if c not in node: return False",
      "            node = node[c]",
      "        return True"
    ],
    example: "Add 'app','apple'. Path a→p→p has '#'(app is a word) and continues l→e→'#'. search('app')=True, search('ap')=False, starts_with('ap')=True.",
    mistakes: [
      "Forgetting the end-of-word marker → 'ap' wrongly reports as a stored word.",
      "For wildcard search, forgetting to branch to all children on '.'.",
      "Reaching for a hash set when the problem is really prefix-based (misses the pruning win)."
    ],
    stick: "Build the dict-of-dicts version from memory once; it demystifies the whole structure. Then do Word Search II and feel how the trie prunes the DFS.",
    drills: [
      { n: "Implement Trie (Prefix Tree)", u: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
      { n: "Design Add and Search Words", u: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
      { n: "Word Search II", u: "https://leetcode.com/problems/word-search-ii/" }
    ]
  },
  {
    id: "heaps", group: "heap", title: "Heaps / priority queues",
    trigger: "\"Top-K,\" \"K-th largest/smallest,\" \"merge K sorted,\" a running median, or scheduling by smallest/largest next.",
    idea: "A heap gives you the min (or max) in O(1) and insert/pop in O(log n) — without keeping everything sorted. For Top-K, hold a heap of size K so you pay log K, not log n. Two heaps (a max-heap + min-heap) track a running median.",
    why: [
      "You rarely need full sorting — you need the extreme element repeatedly, which is exactly a heap's O(log n) guarantee.",
      "Top-K with a size-K min-heap: the smallest of your current best-K sits at the top; anything smaller can't belong, so you pop it. Total O(n log k).",
      "Two-heap median: max-heap holds the lower half, min-heap the upper; balance sizes and the median is at the tops."
    ],
    template: [
      "import heapq",
      "def k_largest(nums, k):",
      "    h = []                      # min-heap of size k",
      "    for x in nums:",
      "        heapq.heappush(h, x)",
      "        if len(h) > k:",
      "            heapq.heappop(h)    # drop smallest",
      "    return h[0]                 # k-th largest"
    ],
    example: "k=2 on [3,1,5,2]: push 3,1 → [1,3]. push5 → pop1 → [3,5]. push2 → pop2 → [3,5]. Top=3 = 2nd largest.",
    mistakes: [
      "Python's heapq is a min-heap only — negate values for a max-heap.",
      "Building a size-K heap but comparing/popping in the wrong direction (min-heap for K-largest, max-heap for K-smallest).",
      "Storing tuples without a tiebreaker → comparison error when priorities tie; add an incrementing counter."
    ],
    stick: "Memorize the size-K heap invariant: \"the heap top is the weakest member of my current best K.\" Solve Kth Largest, Top K Frequent, Merge K Lists, and Find Median from Data Stream — the last one cements the two-heap trick.",
    drills: [
      { n: "Kth Largest Element in an Array", u: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { n: "Top K Frequent Elements", u: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { n: "Merge k Sorted Lists", u: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { n: "Find Median from Data Stream", u: "https://leetcode.com/problems/find-median-from-data-stream/" }
    ]
  },
  {
    id: "backtracking", group: "recursion", title: "Backtracking",
    trigger: "\"Generate all / find all\" — subsets, permutations, combinations, N-Queens, word search, partitions. The answer is a set of arrangements, not a single number.",
    idea: "Explore a decision tree depth-first: <strong>choose</strong> an option, <strong>recurse</strong>, then <strong>un-choose</strong> (backtrack) to try the next. The un-choose step is what makes it backtracking — you restore state so siblings start clean.",
    why: [
      "Every complete path from root to leaf is one candidate answer; pruning invalid branches early keeps it tractable.",
      "The explicit undo keeps a single shared path list correct across the whole tree — no accidental leakage between branches.",
      "Constraints become pruning: skip a choice that already violates the rule instead of exploring a doomed subtree (N-Queens' column/diagonal checks)."
    ],
    template: [
      "def subsets(nums):",
      "    res, path = [], []",
      "    def dfs(start):",
      "        res.append(path[:])          # record a copy",
      "        for i in range(start, len(nums)):",
      "            path.append(nums[i])     # choose",
      "            dfs(i + 1)               # recurse",
      "            path.pop()               # un-choose",
      "    dfs(0)",
      "    return res"
    ],
    example: "subsets([1,2]): record [] → choose1 record [1] → choose2 record [1,2] → pop → pop → choose2 record [2]. Result [[],[1],[1,2],[2]].",
    mistakes: [
      "Appending <code class='inline'>path</code> instead of <code class='inline'>path[:]</code> (a copy) — all results end up pointing at the same mutated list.",
      "Forgetting the pop() → state leaks into sibling branches.",
      "Duplicate results from duplicate inputs — sort first and skip <code class='inline'>nums[i]==nums[i-1]</code> at the same level."
    ],
    stick: "Chant \"choose, recurse, un-choose.\" Draw the decision tree for a size-2 input by hand. Do subsets → permutations → combination sum → N-Queens; they're the same skeleton with different choices and pruning.",
    drills: [
      { n: "Subsets", u: "https://leetcode.com/problems/subsets/" },
      { n: "Permutations", u: "https://leetcode.com/problems/permutations/" },
      { n: "Combination Sum", u: "https://leetcode.com/problems/combination-sum/" },
      { n: "Word Search", u: "https://leetcode.com/problems/word-search/" },
      { n: "N-Queens", u: "https://leetcode.com/problems/n-queens/" }
    ]
  },
  {
    id: "graphs", group: "graphs", title: "Graph thinking (BFS · DFS · topo · union-find · Dijkstra)",
    trigger: "Entities connected by relationships — reachability, shortest path, ordering, connected components, cycles. Many \"non-graph\" problems become easy once you name the nodes and edges.",
    idea: "Step one is modeling: what are nodes, what are edges? Words differing by one letter, courses with prerequisites, grid cells adjacent to neighbors — all graphs. Then the question picks the algorithm.",
    why: [
      "<strong>BFS</strong> = shortest path in an <em>unweighted</em> graph (fewest edges), because it expands by distance layers.",
      "<strong>DFS</strong> = traversal, connected components, cycle detection, and the backbone of backtracking.",
      "<strong>Topological sort</strong> = a valid ordering of a DAG (dependencies); detects cycles as a side effect.",
      "<strong>Union-Find</strong> = dynamic connectivity as edges are added (\"are these two in the same group?\").",
      "<strong>Dijkstra</strong> = shortest path with non-negative weights, using a min-heap of (dist, node)."
    ],
    template: [
      "from collections import deque, defaultdict",
      "def bfs_shortest(adj, src):",
      "    dist = {src: 0}",
      "    q = deque([src])",
      "    while q:",
      "        u = q.popleft()",
      "        for v in adj[u]:",
      "            if v not in dist:          # visited check = shortest locked in",
      "                dist[v] = dist[u] + 1",
      "                q.append(v)",
      "    return dist"
    ],
    example: "Course Schedule = detect a cycle in the prereq DAG via topological sort (Kahn's): repeatedly remove a 0-indegree course; if you can't remove all, there's a cycle → impossible.",
    mistakes: [
      "Marking visited when dequeuing instead of when enqueuing in BFS → the same node queued many times.",
      "Using BFS/DFS for weighted shortest path (need Dijkstra) or Dijkstra with negative edges (need Bellman-Ford).",
      "Grid problems: forgetting bounds checks or the 4-direction delta loop."
    ],
    stick: "Keep a decision line handy: unweighted-shortest→BFS, order/cycle→topo, groups-as-you-go→union-find, weighted-shortest→Dijkstra. Re-derive BFS's \"visited on enqueue\" rule by asking why it stays O(V+E).",
    drills: [
      { n: "Number of Islands", u: "https://leetcode.com/problems/number-of-islands/" },
      { n: "Course Schedule", u: "https://leetcode.com/problems/course-schedule/" },
      { n: "Clone Graph", u: "https://leetcode.com/problems/clone-graph/" },
      { n: "Word Ladder", u: "https://leetcode.com/problems/word-ladder/" },
      { n: "Network Delay Time (Dijkstra)", u: "https://leetcode.com/problems/network-delay-time/" },
      { n: "Number of Connected Components (union-find)", u: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" }
    ]
  },
  {
    id: "intervals", group: "arrays", title: "Intervals",
    trigger: "Inputs are ranges [start, end] — merge overlaps, insert, count rooms/resources, or detect conflicts.",
    idea: "Almost every interval problem starts by sorting — usually by start (to merge) or by end (for greedy scheduling). Once sorted, you only ever compare each interval to the current \"open\" one, giving O(n log n).",
    why: [
      "Sorting by start means overlaps are always adjacent — if the next start ≤ current end, they overlap and merge.",
      "For \"max concurrent\" (meeting rooms), a min-heap of end times tells you when a room frees up.",
      "Greedy \"keep the interval that ends earliest\" is optimal for maximizing non-overlapping picks — the earliest end leaves the most room."
    ],
    template: [
      "def merge(intervals):",
      "    intervals.sort(key=lambda iv: iv[0])",
      "    out = [intervals[0]]",
      "    for s, e in intervals[1:]:",
      "        if s <= out[-1][1]:                 # overlap",
      "            out[-1][1] = max(out[-1][1], e)",
      "        else:",
      "            out.append([s, e])",
      "    return out"
    ],
    example: "[[1,3],[2,6],[8,10]] → sort → [1,3] open; [2,6] overlaps (2≤3) extend to [1,6]; [8,10] no overlap → [[1,6],[8,10]].",
    mistakes: [
      "Sorting by the wrong key (start vs end) for the task.",
      "Using <code class='inline'>&lt;</code> vs <code class='inline'>≤</code> inconsistently for touching intervals — decide if [1,2],[2,3] count as overlapping.",
      "Mutating shared interval objects while iterating."
    ],
    stick: "First question, always: \"sort by start or by end, and why?\" Answer it in one sentence before coding. Drill merge → insert → meeting rooms II (the heap one).",
    drills: [
      { n: "Merge Intervals", u: "https://leetcode.com/problems/merge-intervals/" },
      { n: "Insert Interval", u: "https://leetcode.com/problems/insert-interval/" },
      { n: "Non-overlapping Intervals", u: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { n: "Meeting Rooms II", u: "https://leetcode.com/problems/meeting-rooms-ii/" }
    ]
  },
  {
    id: "greedy", group: "greedy", title: "Greedy",
    trigger: "\"Maximize/minimize\" where a locally-best choice at each step feels like it should be globally optimal — jumps, scheduling, coins with nice denominations.",
    idea: "Make the choice that looks best right now and never reconsider. Greedy is fast and simple <em>but only correct when the problem has the exchange/greedy-choice property</em> — otherwise you need DP. Recognizing which is the real skill.",
    why: [
      "It's valid only if a locally optimal choice provably leads to a globally optimal solution (exchange argument).",
      "Classic wins: interval scheduling (earliest end), Jump Game (track farthest reachable), Huffman coding.",
      "The trap: coin change with arbitrary denominations breaks greedy — that's why it's a DP problem. Always sanity-check with a small counterexample."
    ],
    template: [
      "def can_jump(nums):",
      "    farthest = 0",
      "    for i, step in enumerate(nums):",
      "        if i > farthest: return False   # can't even reach i",
      "        farthest = max(farthest, i + step)",
      "    return True"
    ],
    example: "Jump Game [2,3,1,1,4]: farthest tracks 2,4,4,4,8; index never exceeds farthest → reachable. No DP needed once you see \"farthest reachable\" is the only state that matters.",
    mistakes: [
      "Assuming greedy works without proof — test one adversarial small input first.",
      "Confusing greedy with DP on optimization problems (if a choice depends on future subproblem answers, it's DP).",
      "Sorting by the wrong criterion (greedy usually hinges on the right sort key)."
    ],
    stick: "For any greedy claim, try to break it with a 3–4 element counterexample. If you can't break it, look for the exchange argument. That habit is exactly how interviewers probe greedy answers.",
    drills: [
      { n: "Jump Game", u: "https://leetcode.com/problems/jump-game/" },
      { n: "Jump Game II", u: "https://leetcode.com/problems/jump-game-ii/" },
      { n: "Gas Station", u: "https://leetcode.com/problems/gas-station/" },
      { n: "Task Scheduler", u: "https://leetcode.com/problems/task-scheduler/" }
    ]
  },
  {
    id: "bit-manipulation", group: "greedy", title: "Bit manipulation",
    trigger: "Sets encoded as integers, XOR tricks (\"single number\"), power-of-two checks, or NVIDIA-style low-level questions.",
    idea: "Integers are fixed-size bit arrays; bitwise ops manipulate all bits in parallel. A handful of identities cover most interview uses — especially XOR's self-cancellation (<code class='inline'>x ^ x = 0</code>, <code class='inline'>x ^ 0 = x</code>).",
    why: [
      "XOR cancels pairs, so XOR-ing every element leaves the one unpaired value — O(n) time, O(1) space, no map.",
      "<code class='inline'>n & (n-1)</code> clears the lowest set bit → zero iff power of two, and counts set bits in O(popcount) steps.",
      "A bitmask is a compact set: bit i set means \"element i chosen\" — the basis for bitmask DP and subset enumeration."
    ],
    template: [
      "def single_number(nums):",
      "    x = 0",
      "    for n in nums: x ^= n   # pairs cancel, loner survives",
      "    return x",
      "",
      "is_pow2 = lambda n: n > 0 and (n & (n - 1)) == 0",
      "count_bits = lambda n: bin(n).count('1')"
    ],
    example: "single_number([4,1,2,1,2]): 4^1^2^1^2 = 4 (the 1s and 2s cancel). No extra memory.",
    mistakes: [
      "Precedence surprises — bitwise ops bind loosely; parenthesize (<code class='inline'>(n & (n-1))</code>).",
      "Sign/overflow issues in fixed-width languages (less of an issue in Python's big ints, but interviewers ask about C++/Java).",
      "Reaching for XOR magic when a hash set is clearer — use the trick only when O(1) space is the point."
    ],
    stick: "Memorize the four identities (x^x=0, x^0=x, n&(n-1) clears lowest bit, 1<<i sets bit i) and derive the rest. Write out the bits for a small example when unsure.",
    drills: [
      { n: "Single Number", u: "https://leetcode.com/problems/single-number/" },
      { n: "Number of 1 Bits", u: "https://leetcode.com/problems/number-of-1-bits/" },
      { n: "Counting Bits", u: "https://leetcode.com/problems/counting-bits/" },
      { n: "Sum of Two Integers", u: "https://leetcode.com/problems/sum-of-two-integers/" }
    ]
  }
];
