# Corner Grocer — CS 499 Algorithms and Data Structures Enhancement

Original CS 210 project is preserved in `../original/`. The enhanced version uses an `unordered_map` for average O(1) lookup, case-insensitive normalized item names, alphabetical output, frequency ranking with alphabetical tie breaks, robust line-based menu input, and checked file I/O.

## Build and run (C++17)

```sh
g++ -std=c++17 -Wall -Wextra -pedantic CornerGrocer.cpp -o corner_grocer
./corner_grocer
```

Optional input path: `./corner_grocer path/to/items.txt`. Run from the enhanced directory to use the supplied input file. The program writes `frequency.dat` to the current working directory.

## Tests

```sh
g++ -std=c++17 -Wall -Wextra -pedantic tests.cpp -o tests
./tests
```

## Complexity

Original `std::map` lookup and insertion: O(log u), where u is the number of unique items. Enhanced `std::unordered_map` lookup and insertion: average O(1), worst-case O(u). Loading n items: original O(n log u), enhanced expected O(n). Alphabetical or ranked listing: O(u log u) sorting plus O(u) to copy. Memory: O(u). A hash table sacrifices guaranteed worst-case lookup and intrinsic sorted order; explicit sorting restores predictable display order. No benchmark claims are made from these asymptotic comparisons.

## Input behavior

One item per line; blank lines are skipped. Names are trimmed and lowercased for consistent matching. Unlike the original token-based reader, this also supports item names containing spaces. A missing file or failed backup reports an error and exits nonzero.
