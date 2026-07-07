/* DP family tree — consumed by dynamic-programming.html.
   Each family: how to recognize it, the state-definition template (in English),
   the recurrence shape, a tip, and canonical linked problems. */
window.DP_FAMILIES = [
  {
    id: "linear", title: "1D / linear sequence",
    recognize: "One sequence; at each element you make a small choice (take/skip, extend/end) and the future depends only on where you are (and maybe the last 1–2 elements).",
    state: "dp[i] = the best answer considering the sequence up to (or from) index i.",
    recurrence: "dp[i] = f(dp[i-1], dp[i-2], nums[i]) — usually a max/min/sum over 'take' vs 'skip'.",
    tip: "Almost always compressible to O(1) space because you only look back 1–2 steps. Start here; it's the gentlest family and House Robber is the canonical 'aha'.",
    examples: [
      { n: "Climbing Stairs", u: "https://leetcode.com/problems/climbing-stairs/" },
      { n: "House Robber", u: "https://leetcode.com/problems/house-robber/" },
      { n: "Maximum Subarray (Kadane)", u: "https://leetcode.com/problems/maximum-subarray/" },
      { n: "Decode Ways", u: "https://leetcode.com/problems/decode-ways/" },
      { n: "Delete and Earn", u: "https://leetcode.com/problems/delete-and-earn/" }
    ]
  },
  {
    id: "grid", title: "Grid / 2D",
    recognize: "You move through a 2D grid (usually right/down), or the state is naturally two indices. \"Paths,\" \"min cost path,\" \"largest square.\"",
    state: "dp[i][j] = best answer to reach / end at cell (i, j).",
    recurrence: "dp[i][j] = grid[i][j] + best(dp[i-1][j], dp[i][j-1]) — combine the cells you can arrive from.",
    tip: "Watch the boundaries (first row/column) and the direction of iteration. Often reducible to one row of memory.",
    examples: [
      { n: "Unique Paths", u: "https://leetcode.com/problems/unique-paths/" },
      { n: "Minimum Path Sum", u: "https://leetcode.com/problems/minimum-path-sum/" },
      { n: "Unique Paths II", u: "https://leetcode.com/problems/unique-paths-ii/" },
      { n: "Maximal Square", u: "https://leetcode.com/problems/maximal-square/" }
    ]
  },
  {
    id: "knapsack", title: "Knapsack / subset-sum",
    recognize: "Pick items to hit a target (sum, capacity, amount) with each item usable once (0/1) or unlimited (unbounded). \"Can I make amount X?\", \"fewest coins,\" \"count the ways.\"",
    state: "dp[i][cap] = best/count using the first i items with capacity cap (often flattened to dp[cap]).",
    recurrence: "dp[cap] = combine(skip item, take item → dp[cap - weight] + value). Loop order decides 0/1 vs unbounded.",
    tip: "The subtle rule: for 0/1 knapsack iterate capacity <em>descending</em> (each item once); for unbounded iterate <em>ascending</em> (reuse allowed). Getting this wrong is the classic bug.",
    examples: [
      { n: "Coin Change (fewest)", u: "https://leetcode.com/problems/coin-change/" },
      { n: "Coin Change II (count ways)", u: "https://leetcode.com/problems/coin-change-ii/" },
      { n: "Partition Equal Subset Sum", u: "https://leetcode.com/problems/partition-equal-subset-sum/" },
      { n: "Target Sum", u: "https://leetcode.com/problems/target-sum/" }
    ]
  },
  {
    id: "strings", title: "Two-sequence / strings",
    recognize: "Two strings/arrays compared position by position: subsequence, edit distance, matching. \"Longest common…\", \"minimum edits,\" \"does pattern match.\"",
    state: "dp[i][j] = answer for the first i chars of A and first j chars of B.",
    recurrence: "If A[i-1]==B[j-1]: dp[i][j] = dp[i-1][j-1] (+1 for LCS). Else: combine dp[i-1][j], dp[i][j-1] (and dp[i-1][j-1] for edit).",
    tip: "Draw the (m+1)×(n+1) grid with an empty-string row/column as base cases. The match / no-match branch is the whole engine.",
    examples: [
      { n: "Longest Common Subsequence", u: "https://leetcode.com/problems/longest-common-subsequence/" },
      { n: "Edit Distance", u: "https://leetcode.com/problems/edit-distance/" },
      { n: "Longest Palindromic Subsequence", u: "https://leetcode.com/problems/longest-palindromic-subsequence/" },
      { n: "Regular Expression Matching", u: "https://leetcode.com/problems/regular-expression-matching/" }
    ]
  },
  {
    id: "lis", title: "Subsequence order (LIS)",
    recognize: "Longest/optimal subsequence respecting order (increasing, chainable, divisible). Elements aren't contiguous.",
    state: "dp[i] = best subsequence ending exactly at index i.",
    recurrence: "dp[i] = 1 + max(dp[j]) over all j < i with nums[j] < nums[i]. (O(n²); a patience-sorting + binary search gives O(n log n).)",
    tip: "\"Ending at i\" is the key framing — it makes the transition a scan over valid predecessors. Learn the O(n log n) trick once you're solid on the O(n²) version.",
    examples: [
      { n: "Longest Increasing Subsequence", u: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { n: "Number of LIS", u: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/" },
      { n: "Russian Doll Envelopes", u: "https://leetcode.com/problems/russian-doll-envelopes/" },
      { n: "Longest String Chain", u: "https://leetcode.com/problems/longest-string-chain/" }
    ]
  },
  {
    id: "interval", title: "Interval DP",
    recognize: "You solve a range [i, j] by choosing a split/last-action inside it, combining sub-ranges. \"Burst balloons,\" \"merge stones,\" \"partition for min cost.\"",
    state: "dp[i][j] = best answer for the subarray from i to j.",
    recurrence: "dp[i][j] = best over a split/pivot k in (i, j) of dp[i][k] + dp[k][j] + cost(i, k, j).",
    tip: "Iterate by increasing interval length so smaller ranges are ready. These are hard — save them for later, but the 'choose the last thing to happen in this range' framing unlocks most of them.",
    examples: [
      { n: "Burst Balloons", u: "https://leetcode.com/problems/burst-balloons/" },
      { n: "Palindrome Partitioning II", u: "https://leetcode.com/problems/palindrome-partitioning-ii/" },
      { n: "Minimum Cost to Merge Stones", u: "https://leetcode.com/problems/minimum-cost-to-merge-stones/" }
    ]
  },
  {
    id: "tree", title: "DP on trees",
    recognize: "Optimize over a tree where a node's answer depends on its children's answers. \"Rob the tree,\" \"cameras,\" \"max path sum.\"",
    state: "solve(node) returns a small tuple of answers (e.g. best-if-node-used, best-if-node-skipped).",
    recurrence: "Combine children's returned tuples at the parent; a post-order DFS is the natural driver.",
    tip: "This is just recursion where the return value is your DP state. If you're comfortable with tree recursion, you're most of the way there — decide what each child must report upward.",
    examples: [
      { n: "House Robber III", u: "https://leetcode.com/problems/house-robber-iii/" },
      { n: "Binary Tree Maximum Path Sum", u: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
      { n: "Binary Tree Cameras", u: "https://leetcode.com/problems/binary-tree-cameras/" }
    ]
  },
  {
    id: "bitmask", title: "Bitmask DP",
    recognize: "Small n (≤ ~20) and the state is 'which subset have I used/visited?'. Assignment, TSP-style ordering, partition into groups.",
    state: "dp[mask] (± an extra index) = best answer given the set of used elements encoded in mask's bits.",
    recurrence: "Transition by flipping one bit on: dp[mask | (1<<i)] = combine(dp[mask], cost of adding i).",
    tip: "The n ≤ 20 constraint is the giveaway — 2ⁿ states are affordable. A bit set means 'chosen/visited.' Advanced, but formulaic once you see the mask-as-set idea.",
    examples: [
      { n: "Partition to K Equal Sum Subsets", u: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/" },
      { n: "Shortest Path Visiting All Nodes", u: "https://leetcode.com/problems/shortest-path-visiting-all-nodes/" },
      { n: "Find the Shortest Superstring", u: "https://leetcode.com/problems/find-the-shortest-superstring/" }
    ]
  }
];
