# Let Code 217 Contain Duplicate My Thought Process

After reading about hash tables in _Grokking Algorithms_ today, I wanted to put my understanding into practice.

I used a hash-based Set to store previously encountered numbers, allowing me to check for duplicates in O(1) average lookup time without repeatedly searching through the array.

By using a single loop, I could immediately return true when a duplicate was found or add the number to the Set and continue. This resulted in an efficient O(N) time complexity and O(N) space complexity.

I found this algorithm relatively easy to understand, enjoyable to implement, and a great practical example of how choosing the right data structure can simplify a problem.

All 80 test cases passed on my first submission.
