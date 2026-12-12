# LeetCode 503 - Next Greater Element II

## Problem Understanding
- Find the next strictly greater element.
- Understand how a circular array works.
- Return -1 if no greater element exists.

## Initial Approach
- Recognised similarities with Daily Temperatures.
- Identified the monotonic stack pattern.
- Initialised the result array with -1.

## Implementation Process
- Created a stack to store indices.
- Traversed the array twice.
- Used the modulo operator to simulate circular traversal.
- Compared the current value with the value at the top of the stack.
- Resolved indices using stack.pop().
- Only pushed indices during the first traversal.

## Challenges
- Accessing the value represented by a stack index.
- Understanding circular traversal using modulo.
- Preventing duplicate indices during the second traversal.
- Understanding conditional execution rather than using break.

## Complexity Analysis
- Time Complexity: O(N)
- Space Complexity: O(N)

## Results
- 223/223 test cases passed.
- Accepted on first submission.
- Runtime: 5ms.
- Beats 78.10% of submissions for runtime.
- Language: TypeScript.

## What I Learned

## Future Improvements
