export const topics=[];
function T(group,title,slug,why,invariant,complexity,space,pitfall,fn,cases,questions){
 topics.push({group,title,slug,why,invariant,complexity,space,pitfall,fn,cases,questions:questions.trim().split('\n').filter(Boolean).map(line=>line.split('|'))});
}
// Each algorithm is independently executable. emit(note, state, highlighted indices)
// captures its actual operations. Four fixtures supply distinct input cases.
T('Foundations','Problem solving: input, output and contracts','problem-solving',
'Start with the contract: what input is legal, what output is expected, and whether ordering or mutation matters. A simple correct baseline is preferable to a premature optimization. Here the task counts positive integers.',
'After processing i elements, count equals the number of positive elements in the first i positions. Derive the invariant before writing the loop; compare against hand calculations.',
'O(n) — one visit for each input value','O(1) — one counter, excluding traces',
'Do not assume zero is positive or that the input is nonempty. State the contract before implementing.',
(a,emit=()=>{})=>{let count=0;for(let i=0;i<a.length;i++){if(a[i]>0)count++;emit('Check element '+i,{array:a,count},[i]);}return count;},
[[[-2,3,0,5],2],[[],0],[[1,2,3],3],[[-1,0],0]],
`Which step defines what the solution must do?|Write input/output contract|Optimize memory first|Choose recursion blindly|Sort every input
What does the loop invariant count?|Positive values in processed prefix|All unvisited values|Only the maximum value|The index of the last zero
Why test an empty array?|Verify boundary behavior|Prove all inputs are sorted|Increase complexity|Change the input contract
Which input includes an important boundary value?|An array containing zero|Only large positive values|Only identical positive values|A screenshot`);
T('Foundations','Modern JavaScript for DSA: arrays, loops and pure functions','modern-js',
'Use const for bindings that do not change, let for evolving counters, for...of for values, and explicit indexes when positions matter. Array.map creates a new array; spread is shallow. This example doubles numbers without modifying input.',
'The result contains one doubled value per processed element. An output array is required, so distinguish auxiliary working space from returned output.',
'O(n) — each number is processed once','O(n) — a new output array stores n values',
'const does not freeze an array. Avoid accidentally mutating the original when the contract requires a fresh array.',
(a,emit=()=>{})=>{const result=[];for(const value of a){result.push(value*2);emit('Double '+value,{input:a,result:[...result]});}return result;},
[[[2,5,-1],[4,10,-2]],[[],[]],[[0],[0]],[[3,3],[6,6]]],
`Which declaration prevents reassignment of a binding?|const|let|var|function
What does for...of yield for an array?|Values|Property names as strings|Only indexes|The array length
What does spread copy for a nested object?|References to nested objects|Deep independent nested values|Only primitive keys|Nothing
Why return a fresh array here?|Preserve the original array|Make the loop O(1)|Force sorting|Avoid all allocation`);
T('Foundations','Big O: constant, linear, logarithmic and quadratic growth','big-o',
'Big O describes an upper bound on growth, not wall-clock seconds. Count primitive-scale operations and compare behavior as n grows. The nested-loop example counts ordered pairs and illustrates quadratic work.',
'For every outer index the inner loop visits n positions. The total is n × n, so doubling n multiplies the counted work by four.',
'O(n²) — n outer iterations each perform n inner iterations','O(1) — counters only',
'Do not add two nested n-sized loops as O(2n). Sequential loops add; nested independent loops multiply.',
(n,emit=()=>{})=>{let count=0;for(let i=0;i<n;i++){for(let j=0;j<n;j++){count++;emit('Visit pair ('+i+','+j+')',{i,j,count});}}return count;},
[[3,9],[0,0],[1,1],[5,25]],
`What does O(n²) describe?|Quadratic asymptotic upper bound|Exactly n² milliseconds|Constant space|The input data type
What happens to n² when n doubles?|It grows by a factor of four|It doubles|It stays constant|It becomes logarithmic
Which loop structure usually yields O(n²) here?|Two full nested loops|One loop then another|A single array access|One fixed comparison
Which terms can be dropped in O(3n²+n+7)?|Lower-order terms and constant factors|The largest term|All variables|The input size`);
T('Foundations','Time and space complexity: auxiliary space and amortization','time-space',
'Count both running work and peak extra memory. Output storage and auxiliary workspace should be stated explicitly. Dynamic arrays can occasionally resize; amortized append cost describes a sequence rather than every individual append.',
'The algorithm retains only the running total, so the working state does not grow with the array.',
'O(n) — n additions','O(1) — one accumulator',
'Do not confuse amortized complexity with average-case probability or count the input array as auxiliary storage.',
(a,emit=()=>{})=>{let sum=0;for(let i=0;i<a.length;i++){sum+=a[i];emit('Add current item',{array:a,sum},[i]);}return sum;},
[[[5,2,-3],4],[[],0],[[7],7],[[-2,-9],-11]],
`What is auxiliary space?|Extra working memory beyond input and conventionally output|Entire computer RAM|Only source code size|Total number of comparisons
What does amortized append cost describe?|Cost averaged over a sequence of operations|Probability of a sorted array|Worst individual append always|The size of the output
Which algorithm state grows here?|Neither accumulator nor index grows in item count|A copied result array|A recursive stack of n calls|A hash map of all elements
What is the difference between time and space?|Work versus memory usage|Both measure milliseconds|Space always equals time|Time counts only allocated arrays`);
T('Foundations','Integer precision, BigInt and safe arithmetic','integer-precision',
'Number uses floating-point representation and can represent integers exactly only through Number.MAX_SAFE_INTEGER within the safe range. BigInt handles arbitrarily large integers subject to memory limits. Use decimal strings for large integer JSON inputs.',
'Each iteration multiplies the exact BigInt product by the next integer; the result is converted to a string for JSON display.',
'O(n) multiplications — arithmetic cost also grows with operand bit length','O(log(n!)) bits — result itself grows; BigInt is not fixed-size',
'Do not mix BigInt and Number in arithmetic; JSON.stringify cannot serialize a BigInt directly.',
(n,emit=()=>{})=>{let product=1n;for(let i=2;i<=n;i++){product*=BigInt(i);emit('Multiply by '+i,{i,product:String(product)});}return String(product);},
[[5,'120'],[0,'1'],[1,'1'],[20,'2432902008176640000']],
`Which type preserves arbitrary-size integer arithmetic?|BigInt|Number for every integer|Boolean|String without conversion
Why return a decimal string here?|JSON serialization does not directly support BigInt|BigInt cannot multiply|Strings are always faster|Number automatically recovers lost precision
What happens when adding 1n and 1 directly?|TypeError|2n|2|NaN
Which complexity detail matters for huge BigInt values?|Operand bit length|Only value count|Only browser width|CSS specificity`);
T('Foundations','Testing algorithms: edge cases and dry runs','algorithm-testing',
'Test the smallest legal input, ordinary input, repeated values, boundary values, and cases that expose assumptions. For a maximum function return null on empty input; never initialize the maximum to zero when negatives are legal.',
'After each visit, best is the greatest value in the processed prefix or null if no value has been visited.',
'O(n) — one comparison per value','O(1) — single best value',
'An example that works for positive numbers does not establish correctness for negative arrays.',
(a,emit=()=>{})=>{let best=null;for(let i=0;i<a.length;i++){if(best===null||a[i]>best)best=a[i];emit('Update maximum if larger',{array:a,best},[i]);}return best;},
[[[-9,-2,-6],-2],[[],null],[[2,2,2],2],[[4,9,1],9]],
`Which case exposes initializing a maximum to zero?|All-negative input|Only positive values|Sorted ascending positives|A single positive number
What is a dry run?|Manually track state for selected input|Deploy the program|Skip the loop|Delete tests
What does this contract return for empty input?|null|0|-Infinity|An arbitrary index
Which property should each returned nonempty maximum satisfy?|It is at least every input value and belongs to the input|It is always positive|It is always the last value|It is always unique`);
T('Arrays','Array indexing, traversal and aggregation','array-traversal',
'Arrays store ordered indexed values. JS indices start at zero; length is not the final valid index. Traverse from 0 to length-1 for positional processing; use for...of for values.',
'After visiting index i the sum reflects the prefix ending at i. Avoid reading beyond length.',
'O(n) — single traversal','O(1) — accumulator',
'Do not use <= length in a traversal. Reading array[length] returns undefined for a normal dense array.',
(a,emit=()=>{})=>{let total=0;for(let i=0;i<a.length;i++){total+=a[i];emit('Visit index '+i,{array:a,total},[i]);}return total;},
[[[4,8,2,1],15],[[],0],[[0,0],0],[[-1,5],4]],
`What is the final valid index of a length-n dense array?|n - 1|n|n + 1|Always zero
What does a[i] access?|The element at index i|The array length|Only the first element|A sorted copy
Which condition keeps i in bounds?|i < a.length|i <= a.length|i > a.length|i === -1
What is the identity for addition?|0|1|-1|null`);
T('Arrays','Insertion and deletion in arrays','array-insert-delete',
'Inserting or deleting in the middle of a dense array shifts later elements. This example creates a copy and uses splice to replace a range; splice mutates its receiver, not the original copy source.',
'Values before start remain unchanged; the selected range is removed and item is inserted at start.',
'O(n) — copy and shifting can touch n elements','O(n) — copied array returned',
'Validate indexes and distinguish splice(start, deleteCount, item) from slice(start, end), which does not mutate.',
({a,index,remove,value},emit=()=>{})=>{const b=[...a];emit('Copy input',{array:b,index});b.splice(index,remove,value);emit('Shift and insert',{array:b,index},[index]);return b;},
[[{a:[1,2,3],index:1,remove:1,value:9},[1,9,3]],[{a:[1,2],index:0,remove:0,value:5},[5,1,2]],[{a:[],index:0,remove:0,value:7},[7]],[{a:[1,2,3],index:1,remove:2,value:4},[1,4]]],
`Which method mutates its array receiver?|splice|slice|map|filter
Why copy before splice?|Do not mutate caller's array|Make insertion constant-time|Force a deep clone|Remove the first index
Why may middle insertion take linear time?|Later elements shift|Every element must be recursively hashed|Insertion invokes binary search|Arrays have no indexes
Which parameter is deleteCount?|The number of elements to remove|Ending array index always|The new element|The length of input`);
T('Arrays','Reverse an array with two pointers','array-reversal',
'Move one pointer from each end and swap until they meet. JS destructuring assignment makes a swap easy. Copy first if the original must survive.',
'Elements strictly outside the two pointers already occupy their final reversed positions.',
'O(n) — at most floor(n/2) swaps','O(n) — returned copy; O(1) extra workspace for in-place version',
'Use left < right; handle odd and even lengths, empty and singleton arrays.',
(a,emit=()=>{})=>{const b=[...a];let l=0,r=b.length-1;while(l<r){[b[l],b[r]]=[b[r],b[l]];emit('Swap ends',{array:b,left:l,right:r},[l,r]);l++;r--;}return b;},
[[[1,2,3,4],[4,3,2,1]],[[9],[9]],[[],[]],[[1,2,3],[3,2,1]]],
`Where do the pointers begin?|First and last valid positions|Both at length|Both at index one|Both at midpoint
When does swapping stop?|left >= right|left === 0|right === length|The first swap always
Why does an odd-length middle item stay in place?|It is already its own reversed position|It is dropped|It is always zero|It is always duplicated
What changes the original input?|Swap directly in the input instead of a copy|Read a value|Compare indexes|Return a separate array`);
T('Arrays','Prefix sums and range-sum queries','prefix-sum',
'Precompute prefix[0]=0 and prefix[i+1]=prefix[i]+a[i]. The inclusive range [l,r] is prefix[r+1]-prefix[l]. For many immutable range queries this trades memory and preprocessing for constant-time queries.',
'prefix[k] is the sum of the first k elements, including the empty prefix.',
'O(n+q) — n preprocessing operations and q constant-time queries','O(n+q) — prefix plus returned answers',
'The extra leading zero avoids special-casing l=0. Prefix sums become stale after updates.',
({a,queries},emit=()=>{})=>{const p=[0];for(const x of a){p.push(p.at(-1)+x);emit('Extend prefix',{array:a,prefix:[...p]});}return queries.map(([l,r])=>{const sum=p[r+1]-p[l];emit('Subtract prefixes',{prefix:p,left:l,right:r,sum});return sum;});},
[[{a:[2,4,1,3],queries:[[1,3],[0,0]]},[8,2]],[{a:[-2,5],queries:[[0,1]]},[3]],[{a:[],queries:[]},[]],[{a:[7],queries:[[0,0]]},[7]]],
`What is prefix[0]?|0|a[0]|Array length|undefined
What is the inclusive range sum formula?|prefix[r+1] - prefix[l]|prefix[r] - prefix[l]|prefix[l] + prefix[r]|a[l] - a[r]
When is a static prefix array best?|Many queries on unchanged data|Frequent arbitrary point updates only|A single key lookup|Sorting linked nodes
What is query work after preprocessing?|O(1)|O(n²)|O(n)|O(log n)`);
T('Arrays','Difference arrays and range updates','difference-array',
'A difference array stores changes at range boundaries. Add delta at l, subtract delta at r+1; a prefix scan reconstructs the result. Useful when many range additions are applied before reading final values.',
'The running difference sum equals the net update affecting the current index.',
'O(n+q) — boundary updates and a reconstruction pass','O(n) — difference and output storage',
'Allocate n+1 to allow r+1 when r is the final index; this technique does not answer interleaved sum queries by itself.',
({n,updates},emit=()=>{})=>{const d=Array(n+1).fill(0);for(const [l,r,v] of updates){d[l]+=v;d[r+1]-=v;emit('Mark update boundaries',{difference:[...d],left:l,right:r});}let s=0;return d.slice(0,n).map((v,i)=>{s+=v;emit('Reconstruct position '+i,{difference:d,current:s},[i]);return s;});},
[[{n:5,updates:[[1,3,2],[2,4,1]]},[0,2,3,3,1]],[{n:1,updates:[[0,0,5]]},[5]],[{n:3,updates:[]},[0,0,0]],[{n:3,updates:[[0,2,-1]]},[-1,-1,-1]]],
`What marks the end of an inclusive update?|Subtract delta at r+1|Subtract at r|Add delta at r+1|Clear the full array
How do you reconstruct values?|Prefix sum of differences|Binary search directly|Reverse the input|Hash all indexes
What size handles an update ending at n-1?|n+1|n-1|1|0
Which workload fits difference arrays?|Batch range additions then final values|Frequent interleaved arbitrary queries|Graph shortest paths|String matching`);
T('Arrays','Two-dimensional arrays and matrix transpose','matrix-transpose',
'A rectangular matrix has rows and columns. The transpose swaps row and column indices. For an r×c input the output is c×r.',
'Every input cell at [i][j] is assigned to exactly one output cell [j][i].',
'O(r×c) — each cell is copied once','O(r×c) — output matrix',
'Avoid Array(rows).fill(Array(cols).fill(0)): all rows would share one array. Use Array.from with a factory.',
(a,emit=()=>{})=>{if(!a.length)return [];const b=Array.from({length:a[0].length},()=>Array(a.length).fill(null));for(let i=0;i<a.length;i++)for(let j=0;j<a[i].length;j++){b[j][i]=a[i][j];emit('Copy ['+i+','+j+'] to ['+j+','+i+']',{matrix:b,row:i,column:j});}return b;},
[[[[1,2,3],[4,5,6]],[[1,4],[2,5],[3,6]]],[[],[]],[[[7]],[[7]]],[[[1],[2]],[[1,2]]]],
`Which output index receives input[i][j]?|output[j][i]|output[i][j]|output[i+1][j]|output[j][i+1]
What shape follows transpose of 2×3?|3×2|2×3|6×6|1×6
Why use an Array.from row factory?|Creates independent rows|Sorts each row|Eliminates all memory|Forces a square matrix
What is the contract here?|Rectangular input|Only sorted arrays|Only graph edges|Only prime values`);
T('Strings','Strings, Unicode code points and reversal','unicode-strings',
'JS string indexing and length operate on UTF-16 code units, not always user-visible characters. Array.from or for...of iterates Unicode code points. Grapheme clusters such as combined accents need Intl.Segmenter for human-perceived characters.',
'Build the reverse from the sequence of code points; no surrogate pair is split by Array.from.',
'O(n) — iterate and reverse n code points','O(n) — copied code point array and output string',
'Code points are not grapheme clusters. Do not claim this fully reverses every emoji sequence as a visible unit.',
(s,emit=()=>{})=>{const p=Array.from(s);let out='';for(let i=p.length-1;i>=0;i--){out+=p[i];emit('Append code point',{points:p,output:out},[i]);}return out;},
[['A😀B','B😀A'],['',''],['ab','ba'],['éa','aé']],
`What does JS string.length count?|UTF-16 code units|Always visible graphemes|Always Unicode code points|Bytes in UTF-8
What does Array.from(string) iterate?|Unicode code points|HTML elements|Only ASCII bytes|Object keys
Which API can segment human-perceived graphemes?|Intl.Segmenter|JSON.parse|Math.floor|Array.sort
Are JS strings mutable?|No, operations return new strings|Yes, index assignment edits them|Only in strict mode|Only when empty`);
T('Strings','Palindrome detection','palindrome',
'A palindrome reads identically in both directions under the chosen comparison contract. This version compares code points exactly and is case-sensitive. Use two pointers rather than generating a reverse copy.',
'All pairs outside the current pointers have matched; any mismatch proves the string is not a palindrome.',
'O(n) — at most half of the code-point pairs','O(n) — Array.from code-point copy; O(1) pointer workspace',
'Decide whether case, punctuation and normalization should be ignored before applying the algorithm.',
(s,emit=()=>{})=>{const a=Array.from(s);for(let l=0,r=a.length-1;l<r;l++,r--){emit('Compare '+a[l]+' with '+a[r],{array:a,left:l,right:r},[l,r]);if(a[l]!==a[r])return false;}return true;},
[['racecar',true],['abc',false],['',true],['Aa',false]],
`When can the algorithm return false?|First unequal mirrored pair|Any equal mirrored pair|Before reading input always|Only after sorting
Why is empty string a palindrome under this contract?|No mirrored pair violates equality|It contains a hidden letter|It is always numeric|Its length is negative
Does Aa match here?|No, comparison is case-sensitive|Yes, automatically lowercases|Only if sorted|Throws an error
What must be specified before ignoring punctuation?|Normalization and comparison contract|HTTP method|Matrix dimensions|Heap size`);
T('Strings','Anagrams and character frequency','anagrams',
'Two strings are anagrams if they contain the same multiset of code points in any order. Count one string and decrement using the other; this handles duplicates without sorting.',
'The Map stores remaining counts from the first string after consuming the prefix of the second.',
'O(n+m) expected — Map access is typically near constant for these operations','O(k) — k distinct code points',
'Checking membership only is insufficient for repeated letters. This version is case-sensitive and does not normalize.',
({a,b},emit=()=>{})=>{const m=new Map();for(const c of a){m.set(c,(m.get(c)||0)+1);emit('Count '+c,{counts:[...m]});}for(const c of b){const n=m.get(c)||0;if(!n)return false;if(n===1)m.delete(c);else m.set(c,n-1);emit('Consume '+c,{counts:[...m]});}return m.size===0;},
[[{a:'listen',b:'silent'},true],[{a:'aab',b:'abb'},false],[{a:'',b:''},true],[{a:'a',b:'aa'},false]],
`What must anagrams preserve?|Every character's frequency|Only the first letter|Original ordering|String length alone
Why decrement rather than only check membership?|Repeated characters must be matched exactly|Map requires sorted keys|Strings are mutable|It removes duplicate input letters
When must the final Map be empty?|All counts have been consumed|The input is always one character|Only when b is shorter|Before reading b
Which complexity variable represents distinct symbols?|k|Only n squared|The browser viewport|The recursion depth`);
T('Hashing','Hash maps, frequency tables and collisions','hash-map',
'Hash-based maps associate keys with values and enable membership/counting. JavaScript Map preserves insertion order and accepts arbitrary keys. Typical hash-based implementation gives efficient lookup; ECMAScript requires average sublinear access rather than promising O(1) worst case.',
'Each consumed value increments its count precisely once. Returning entries preserves first-occurrence order.',
'O(n) expected with typical Map access','O(k) — distinct keys',
'Objects with identical properties but different identities are different Map keys. Do not rely on a guaranteed worst-case O(1).',
(a,emit=()=>{})=>{const m=new Map();for(const x of a){m.set(x,(m.get(x)||0)+1);emit('Count '+x,{entries:[...m]});}return [...m];},
[[[3,1,3,2],[[3,2],[1,1],[2,1]]],[[],[]],[[2,2],[[2,2]]],[[0,-1,0],[[0,2],[-1,1]]]],
`Which structure associates arbitrary keys with values?|Map|Stack|Queue|String
How are hash collisions handled conceptually?|Resolve them while preserving distinct keys|Discard colliding keys always|Sort every key on lookup|Treat matching hash as equality
What is retained for each distinct key here?|Its frequency|Its last CSS class|Only its first index|A random value
Which Map key comparison distinguishes two different object references?|Identity|Structural deep equality|JSON text automatically|Array length`);
T('Hashing','Sets and duplicate detection','hash-set',
'A Set stores distinct values using SameValueZero equality, so repeated NaN is treated as the same key and +0/-0 compare equal. Detect duplicates by checking before insertion.',
'The Set contains exactly the distinct items in the processed prefix; encountering an existing item proves duplication.',
'O(n) expected — one membership and insertion per item','O(n) — up to n unique values',
'Object equality is identity-based, not deep structural equality.',
(a,emit=()=>{})=>{const seen=new Set();for(let i=0;i<a.length;i++){const x=a[i],duplicate=seen.has(x);emit('Check membership',{array:a,seen:[...seen],duplicate},[i]);if(duplicate)return true;seen.add(x);}return false;},
[[[4,1,4],true],[[],false],[[1,2,3],false],[[0,0],true]],
`When should membership be checked?|Before inserting the current item|After inserting it always|Only after sorting|Only for negative numbers
Which operation tests Set membership?|has|findIndex|push|splice
What is the maximum Set size here?|n distinct items|Always one|n squared|Zero
How are distinct object references compared in Set?|By identity|Deep structural equality|JSON serialization automatically|By property count`);
T('Searching','Linear search','linear-search',
'Linear search scans values from left to right until the target is found. It works for unsorted inputs and returns the first matching index, or -1 if no match.',
'Before checking index i, all earlier positions have been ruled out.',
'O(n) worst case — target may be absent or last','O(1) — index only',
'Do not return 0 for not found; index 0 is a valid match.',
({a,target},emit=()=>{})=>{for(let i=0;i<a.length;i++){emit('Compare target '+target,{array:a,index:i,target},[i]);if(a[i]===target)return i;}return -1;},
[[{a:[9,4,2,4],target:4},1],[{a:[],target:1},-1],[{a:[3],target:3},0],[{a:[1,2,3],target:8},-1]],
`Which input ordering is required?|None|Ascending only|Descending only|Strictly unique values
Which match is returned for duplicates?|First matching index|Last always|Number of duplicates|All matches as a Set
When does worst-case work occur?|Absent or last target|Always index zero|Empty input only|Every array is sorted
What indicates no match?|-1|0|false only|The first value`);
T('Searching','Binary search: exact match','binary-search',
'Binary search repeatedly halves a sorted search interval. Compare the target to the middle; discard the half that cannot contain it. Use ascending order here. Unlike linear search, sortedness is essential.',
'If the target exists, at least one occurrence lies in the inclusive interval [left,right]. When it becomes empty the target is absent.',
'O(log n) — remaining interval roughly halves each comparison','O(1) — iterative bounds',
'Use left <= right for inclusive bounds, mid=left+floor((right-left)/2), and move past mid. Duplicates may return any matching index.',
({a,target},emit=()=>{})=>{let left=0,right=a.length-1;while(left<=right){const mid=left+Math.floor((right-left)/2);emit('Compare middle '+a[mid]+' with '+target,{array:a,left,mid,right,target},[mid]);if(a[mid]===target)return mid;if(a[mid]<target)left=mid+1;else right=mid-1;emit('Discard impossible half',{array:a,left,right,target});}return -1;},
[[{a:[2,5,8,12,16,23,38],target:23},5],[{a:[],target:4},-1],[{a:[7],target:7},0],[{a:[1,3,5,7],target:4},-1]],
`Which precondition makes discarding half valid?|Ascending sorted array|Unsorted array with unique values|All values negative|A linked list
When a[mid] < target, what changes?|left becomes mid+1|right becomes mid-1|left becomes mid-1|Return mid
Why use left <= right?|The one remaining position must be checked|Because right is exclusive|To force exactly n comparisons|To avoid comparing target
What is guaranteed with duplicates?|Any matching index, not necessarily the first|First always|Last always|The count`);
T('Searching','Lower bound: first value at least target','lower-bound',
'Lower bound answers an insertion-position query: find the first index whose value is >= target. Use a half-open interval [lo,hi), initially [0,n), and return lo even when it equals n.',
'Positions before lo are strictly less than target; positions at or after hi are at least target.',
'O(log n) — binary search of the boundary','O(1) — two bounds',
'Do not return immediately on equality: duplicates might have an earlier match. Returning n is valid.',
({a,target},emit=()=>{})=>{let lo=0,hi=a.length;while(lo<hi){const mid=lo+Math.floor((hi-lo)/2);emit('Check >= boundary',{array:a,lo,hi,mid,target},[mid]);if(a[mid]<target)lo=mid+1;else hi=mid;}return lo;},
[[{a:[1,2,2,2,5],target:2},1],[{a:[],target:2},0],[{a:[1,3,9],target:10},3],[{a:[2,4],target:1},0]],
`Which result does lower bound find?|First index with value >= target|Last index with value <= target|An arbitrary exact match|Always the final index
What is the initial exclusive high bound?|a.length|a.length-1|-1|0 always
If a[mid] equals target, how is high updated?|hi = mid|hi = mid - 1|lo = mid + 1|Return immediately
What if every value is smaller?|Return n|Return -1|Return 0|Throw`);
T('Searching','Upper bound and duplicate count','upper-bound',
'Upper bound finds the first index whose value is > target. The difference between upper bound and lower bound counts occurrences in a sorted array.',
'Before lo all values are <= target; at or beyond hi all are > target.',
'O(log n) — halve the half-open interval','O(1) — bounds only',
'Distinguish greater-than from greater-than-or-equal. The returned insertion index may equal array length.',
({a,target},emit=()=>{})=>{let l=0,r=a.length;while(l<r){const m=l+Math.floor((r-l)/2);emit('Check > boundary',{array:a,left:l,right:r,mid:m,target},[m]);if(a[m]<=target)l=m+1;else r=m;}return l;},
[[{a:[1,2,2,2,5],target:2},4],[{a:[],target:4},0],[{a:[2,4],target:1},0],[{a:[2,4],target:5},2]],
`What does upper bound return?|First index with value > target|First index >= target|Last index < target|Only exact matches
How do you count target occurrences?|upperBound - lowerBound|lowerBound - upperBound|upperBound + 1|array length - 1
What happens when a[mid] equals target?|Move left bound past mid|Move right bound to mid|Return mid|End with -1
Which interval convention is used?|Half-open [l,r)|Closed [l,r] with r=n|Open (l,r)|Unbounded`);
T('Searching','Search in a rotated sorted array','rotated-search',
'A rotation of a strictly increasing array consists of two sorted runs. At every step at least one half is sorted; test whether the target lies within its bounds, otherwise search the other half.',
'The target, if present, remains in [l,r]. Distinct values let endpoint comparisons determine which half is sorted.',
'O(log n) — one half is discarded per iteration for distinct values','O(1) — fixed bounds',
'Duplicates can make the sorted-half test ambiguous and degrade variants to O(n); this implementation requires unique values.',
({a,target},emit=()=>{})=>{let l=0,r=a.length-1;while(l<=r){const m=l+Math.floor((r-l)/2);emit('Identify the sorted half',{array:a,left:l,mid:m,right:r,target},[l,m,r]);if(a[m]===target)return m;if(a[l]<=a[m]){if(a[l]<=target&&target<a[m])r=m-1;else l=m+1;}else{if(a[m]<target&&target<=a[r])l=m+1;else r=m-1;}}return -1;},
[[{a:[4,5,6,7,0,1,2],target:0},4],[{a:[],target:5},-1],[{a:[3],target:3},0],[{a:[6,8,1,3,4],target:7},-1]],
`What property enables the search?|At least one half is sorted|Every half is unsorted|All values are equal|Rotation count must be zero
When left half is sorted, when is target there?|a[l] <= target < a[m]|target > a[r] always|target === l|a[m] < target <= a[r]
What assumption is required here?|Distinct values in a rotated ascending array|All values negative|Known pivot index|Only even lengths
What can duplicates change?|Cause ambiguous half selection and linear worst case|Make every search constant-time|Guarantee first index|Remove all comparisons`);
T('Searching','Binary search on answer: minimum feasible capacity','binary-search-answer',
'Binary search also works on monotone predicates. Given nonnegative task weights packed in order into groups, find the minimum capacity that uses at most k groups. A larger capacity never increases the required group count.',
'The optimal feasible capacity remains between lo and hi. When mid is feasible keep it as a candidate; otherwise discard mid and smaller capacities.',
'O(n log(sum-max+1)) — each feasibility scan is linear','O(1) — capacity bounds and counters',
'Do not binary-search a nonmonotone predicate. Require nonempty weights and k>=1; empty input returns 0.',
({a,k},emit=()=>{})=>{if(!a.length)return 0;let lo=Math.max(...a),hi=a.reduce((s,v)=>s+v,0);while(lo<hi){const cap=lo+Math.floor((hi-lo)/2);let bins=1,s=0;for(const v of a){if(s+v>cap){bins++;s=0;}s+=v;}emit('Test capacity '+cap,{array:a,lo,hi,capacity:cap,groups:bins,k});if(bins<=k)hi=cap;else lo=cap+1;}return lo;},
[[{a:[7,2,5,10,8],k:2},18],[{a:[],k:1},0],[{a:[5],k:1},5],[{a:[1,2,3],k:3},3]],
`What property must the feasibility predicate have?|Monotonicity|Random outcomes|Recursive definition only|Negative input sizes
What is the minimum possible capacity bound?|Largest individual item|Always zero|Number of groups|Smallest item always
What happens if candidate is feasible?|Keep it and search smaller capacities|Discard it and search larger only|Return -1|Sort weights
What is the upper capacity bound?|Sum of all weights|Number of elements|Smallest weight|One`);
T('Sorting','Bubble sort','bubble-sort','Repeated adjacent comparisons swap out-of-order values. Each completed pass moves the largest remaining value to the end. Early exit when no swap occurs.','Suffix beyond the active boundary is final; adjacent comparisons preserve equal-item order when swapping only on >.','O(n²) worst/average, O(n) best with early exit','O(n) returned copy, O(1) working space','Do not swap equal keys if stability matters.',
(a,e=()=>{})=>{const b=[...a];for(let end=b.length-1;end>0;end--){let swapped=false;for(let j=0;j<end;j++){if(b[j]>b[j+1]){[b[j],b[j+1]]=[b[j+1],b[j]];swapped=true;}e('Compare adjacent items',{array:b,end},[j,j+1]);}if(!swapped)break;}return b;},
[[[5,1,4,2],[1,2,4,5]],[[],[]],[[1,2,3],[1,2,3]],[[3,3,1],[1,3,3]]],
`Which values are compared?|Adjacent values|Only first and last|Random pivots|Hash keys
What becomes final each pass?|Largest remaining value at the right|Smallest value at the right always|Every value|The median
When is early exit safe?|A full pass has no swaps|First pair matches|First swap occurs|n is odd
Is this implementation stable?|Yes, equal values are not swapped|No, equal values always swap|Only for negative values|Only when unsorted`);
T('Sorting','Selection sort','selection-sort','Find the minimum in the unsorted suffix and exchange it with the first unsorted position. It uses few swaps but always scans the suffix.','Before pass i, prefix [0,i) contains the smallest values in final order.','O(n²) comparisons in best and worst cases','O(n) returned copy, O(1) working space','Classic nonadjacent swaps are not stable.',
(a,e=()=>{})=>{const b=[...a];for(let i=0;i<b.length-1;i++){let m=i;for(let j=i+1;j<b.length;j++){if(b[j]<b[m])m=j;e('Find minimum',{array:b,minimum:m,boundary:i},[m,j]);}[b[i],b[m]]=[b[m],b[i]];e('Place minimum',{array:b},[i,m]);}return b;},
[[[9,2,7,1],[1,2,7,9]],[[],[]],[[2,1],[1,2]],[[1,1,0],[0,1,1]]],
`What is selected per pass?|Minimum of unsorted suffix|Random element|Adjacent maximum only|Middle element
How many swaps at most for n items?|n-1|n²|2n²|Always zero
Why is classic selection sort unstable?|A nonadjacent swap can reorder equal keys|It swaps all equal keys only|It uses recursion|It has no comparisons
Does sorted input eliminate comparisons?|No|Yes, always|Only when odd length|Only for zero`);
T('Sorting','Insertion sort','insertion-sort','Grow a sorted prefix by taking the next key, shifting strictly greater prefix values right, then inserting the key in its gap. Good for small or almost sorted inputs.','Prefix before the next key is sorted and contains exactly the prior items.','O(n²) worst, O(n) best for already sorted input','O(n) returned copy, O(1) working space','Save the key before shifting; shifting >= instead of > can destroy stability.',
(a,e=()=>{})=>{const b=[...a];for(let i=1;i<b.length;i++){const key=b[i];let j=i-1;while(j>=0&&b[j]>key){b[j+1]=b[j];e('Shift larger value',{array:b,key},[j,j+1]);j--;}b[j+1]=key;e('Insert key',{array:b,key},[j+1]);}return b;},
[[[5,3,4,1],[1,3,4,5]],[[],[]],[[1,2,3],[1,2,3]],[[4,4,2],[2,4,4]]],
`What is maintained?|Sorted prefix|Sorted suffix only|A hash table|Heap property
Which values shift?|Strictly greater than key|Every equal key necessarily|Only smaller values|The final index
Why save key first?|Shifts may overwrite its original position|Key must be randomized|Key is always null|JavaScript requires a class
Which input is favorable?|Nearly sorted|Reverse sorted always|Random strings only|A graph`);
T('Sorting','Merge sort','merge-sort','Split into halves, recursively sort each, then merge using two advancing pointers. Choose the left item on ties to retain stability.','During merge the output is sorted and contains the smallest already consumed values of both sorted halves.','O(n log n) in best/average/worst cases','O(n) auxiliary/output peak plus O(log n) recursion frames (excluding trace snapshots)','Both halves must be sorted before merging; do not repeatedly shift() from the front of arrays.',
(a,e=()=>{})=>{function sort(b){if(b.length<=1)return b;const m=Math.floor(b.length/2);e('Split array',{array:b,mid:m},[m]);const l=sort(b.slice(0,m)),r=sort(b.slice(m));let i=0,j=0;const out=[];while(i<l.length||j<r.length){if(j===r.length||(i<l.length&&l[i]<=r[j]))out.push(l[i++]);else out.push(r[j++]);e('Merge smallest next',{left:l,right:r,output:[...out]});}return out;}return sort([...a]);},
[[[8,3,2,9,1],[1,2,3,8,9]],[[],[]],[[4],[4]],[[3,1,3],[1,3,3]]],
`What does the merge combine?|Two sorted sequences|Two arbitrary unsorted lists without sorting|Only equal values|A graph and a tree
Why pick left on ties?|Preserve input order of equal keys|Make recursion terminate earlier|Avoid memory allocation|Guarantee pivot balance
How many levels for balanced splitting?|O(log n)|O(n²)|Exactly n|O(1)
Why avoid repeated Array.shift in merge?|Front removal may shift remaining items|It is a syntax error|It changes numerical comparison|It automatically reverses`);
T('Sorting','Quick sort and three-way partition','quick-sort','Choose a pivot and partition values into less, equal, and greater buckets; recursively sort the unequal buckets. Three-way partition handles duplicate-heavy arrays well. This educational version allocates buckets.','Each partition is exhaustive and preserves all input occurrences; every element in less precedes equal, which precedes greater.','O(n log n) expected with balanced/random-like partitions; O(n²) worst','O(n log n) possible cumulative allocations, O(n²) worst peak for skewed recursion with retained arrays; in-place partition variants use less','Pivot choice matters. This is not the in-place Lomuto/Hoare variant.',
(a,e=()=>{})=>{function sort(b){if(b.length<=1)return b;const p=b[Math.floor(b.length/2)],l=[],eq=[],r=[];for(const x of b){(x<p?l:x>p?r:eq).push(x);e('Partition around '+p,{less:l,equal:eq,greater:r});}return [...sort(l),...eq,...sort(r)];}return sort([...a]);},
[[[4,1,4,3,2],[1,2,3,4,4]],[[],[]],[[8],[8]],[[3,2,1],[1,2,3]]],
`What is the pivot used for?|Partition relative values|Always the final answer|Find array length|Compute a hash
Why keep an equal bucket?|Do not recurse on values equal to pivot|Remove repeated values from output|Guarantee no memory use|Force descending order
What causes worst-case quadratic work?|Repeated highly unbalanced partitions|Always balanced halves|All elements equal in three-way version|An empty array
What is different from in-place partition?|This example allocates buckets|It has no recursion|It requires sorted input|It changes pivot into a string`);
T('Sorting','Heap sort','heap-sort','Build a max heap, swap its root with the last active item, shrink heap, and sift down. A heap is a complete binary tree encoded in an array.','Root is the maximum of the active heap; suffix beyond heap size is in final sorted order.','O(n log n) worst; bottom-up heap build O(n)','O(n) returned copy, O(1) working space','Heap ordering is partial, not a globally sorted array; heap sort is generally unstable.',
(a,e=()=>{})=>{const b=[...a];function down(i,n){while(true){let m=i,l=2*i+1,r=l+1;if(l<n&&b[l]>b[m])m=l;if(r<n&&b[r]>b[m])m=r;if(m===i)break;[b[i],b[m]]=[b[m],b[i]];e('Sift down',{array:b,heapSize:n},[i,m]);i=m;}}for(let i=Math.floor(b.length/2)-1;i>=0;i--)down(i,b.length);for(let end=b.length-1;end>0;end--){[b[0],b[end]]=[b[end],b[0]];e('Extract maximum',{array:b,heapSize:end},[0,end]);down(0,end);}return b;},
[[[4,10,3,5,1],[1,3,4,5,10]],[[],[]],[[2],[2]],[[3,1,3],[1,3,3]]],
`Which heap creates ascending order by extraction to end?|Max heap|Min heap used identically|FIFO queue|Hash map
Where are children of index i?|2i+1 and 2i+2|i-1 and i+1|i/2 and i/3|Always indexes 0 and 1
Why reduce heap size after swap?|Exclude final sorted suffix|Drop every minimum|Grow input|Change comparator
What is bottom-up heap construction?|O(n)|O(n²)|O(1)|O(n log² n)`);
T('Sorting','Counting sort','counting-sort','For integer keys in a manageable range, count each key then emit keys in order. Offset by minimum to support negative integers. Stable record sorting requires cumulative positions and stable placement.','Count bucket at v-min stores exactly the number of occurrences of v.','O(n+k) for range size k=max-min+1','O(n+k) including output and counts','Huge sparse ranges can consume excessive memory; use comparison sorting instead.',
(a,e=()=>{})=>{if(!a.length)return [];const min=Math.min(...a),max=Math.max(...a),c=Array(max-min+1).fill(0);for(const x of a){c[x-min]++;e('Increment frequency',{array:a,counts:c,offset:min},[x-min]);}const out=[];for(let i=0;i<c.length;i++){for(let j=0;j<c[i];j++)out.push(i+min);e('Emit counted value',{counts:c,output:[...out]},[i]);}return out;},
[[[4,-1,2,2],[-1,2,2,4]],[[],[]],[[5],[5]],[[0,0,1],[0,0,1]]],
`What does k represent?|Integer key range size|Number of pointers|Recursion depth|Only duplicate count
How are negative integers supported?|Offset by minimum|Use negative JS array indexes|Discard them|Multiply all by zero
When is counting sort unsuitable?|Huge sparse key range|Small dense integer keys|Many repeated small keys|Empty input
How can stable record sorting be implemented?|Cumulative counts and stable placement|Randomly swap records|Only emit primitive keys|Always reverse equal keys`);
T('Sorting','Radix sort (LSD)','radix-sort','Least-significant-digit radix sort stably buckets nonnegative integers by each decimal digit. After processing units, tens, hundreds, the final order is numeric.','After digit d, values are sorted by the d+1 least-significant digits. Stable bucket collection preserves earlier digit ordering.','O(d(n+b)) — d digits, base b=10','O(n+b) — buckets and copies','Negative and arbitrary floating values need a separate representation strategy; do not use unstable digit passes.',
(a,e=()=>{})=>{let b=[...a];const max=Math.max(0,...b);for(let p=1;p<=max;p*=10){const buckets=Array.from({length:10},()=>[]);for(const x of b){buckets[Math.floor(x/p)%10].push(x);e('Bucket digit at '+p,{array:b,buckets,place:p});}b=buckets.flat();e('Collect stable digit pass',{array:b,place:p});}return b;},
[[[170,45,75,90,802,24,2,66],[2,24,45,66,75,90,170,802]],[[],[]],[[0,0],[0,0]],[[12,11,2],[2,11,12]]],
`Which digit is processed first in LSD radix?|Least significant|Most significant|Random digit|Sign bit only
Why must each pass be stable?|Preserve ordering by previously processed digits|Guarantee no allocation|Skip equal digit values|Make base equal n
What does d denote?|Number of digit positions|Number of duplicates|Graph depth|Number of edges
Which contract applies here?|Nonnegative safe integers|Arbitrary floating point|Any string locale order|Negative keys without adaptation`);
T('Sorting','Bucket sort','bucket-sort','Distribute numbers in [0,1) into interval buckets, insertion-sort each bucket, then concatenate in bucket order. Distribution determines performance.','Every bucket covers a disjoint increasing interval; sorting internally makes concatenation globally sorted.','Expected O(n+k) with roughly uniform distribution and suitable k≈n; O(n²) worst if one bucket dominates','O(n+k) — buckets and returned array','Validate range and bucket index; value 1 is excluded by this contract.',
(a,e=()=>{})=>{const k=Math.max(1,a.length),b=Array.from({length:k},()=>[]);for(const x of a){const i=Math.floor(x*k);b[i].push(x);e('Assign interval bucket',{buckets:b,index:i},[i]);}for(const v of b){for(let i=1;i<v.length;i++){let j=i-1,key=v[i];while(j>=0&&v[j]>key)v[j+1]=v[j--];v[j+1]=key;}e('Sort bucket',{buckets:b});}return b.flat();},
[[[0.42,0.12,0.33,0.91],[0.12,0.33,0.42,0.91]],[[],[]],[[0.5],[0.5]],[[0.3,0.3,0.1],[0.1,0.3,0.3]]],
`Which distribution supports expected linear behavior?|Roughly uniform bucket occupancy|All values in one bucket|All indexes identical|Random comparator
Why concatenate in bucket order?|Intervals are already ordered|Buckets are randomly numbered|It reverses every bucket|It drops duplicates
What happens if all values land in one bucket?|Quadratic insertion sort worst case|Guaranteed constant work|Always logarithmic|No sorting needed
Which value is excluded here?|1|0|0.5|0.99`);
T('Sorting','Shell sort','shell-sort','Apply insertion sorting to elements separated by a decreasing gap. Long-distance moves reduce disorder before the final gap-1 insertion pass.','After gap g, each index subsequence with stride g is sorted; gap 1 finishes global sorting.','Depends on gap sequence; halving gaps has O(n²) worst-case bound','O(n) returned copy, O(1) working space','Ensure final gap is 1; classic Shell sort is generally not stable.',
(a,e=()=>{})=>{const b=[...a];for(let g=Math.floor(b.length/2);g>0;g=Math.floor(g/2)){for(let i=g;i<b.length;i++){const key=b[i];let j=i;while(j>=g&&b[j-g]>key){b[j]=b[j-g];j-=g;}b[j]=key;e('Gap '+g+' insertion',{array:b,gap:g},[i,j]);}}return b;},
[[[8,5,3,1,9],[1,3,5,8,9]],[[],[]],[[2,1],[1,2]],[[4,4,2],[2,4,4]]],
`What is the final gap?|1|0 as a sorting pass|n|Always 2
What does each gap pass sort?|Stride-g subsequences|Only adjacent pairs for every gap|Random hash buckets|The largest item only
Why does gap 1 finish sorting?|It becomes insertion sort on the entire array|It makes all elements equal|It drops unsorted items|It reverses the array
Does complexity depend on gap sequence?|Yes|No, always O(n)|No, always O(log n)|Only on value type`);
T('Sorting','JavaScript Array.sort, comparator and stability','js-sort',
'Array.prototype.sort sorts in place; default ordering compares string representations. Supply (a,b)=>a-b for numeric ascending and use toSorted or a copy to preserve input. Modern ECMAScript requires stable Array.sort. Engines choose their algorithm.','Comparator sign specifies relative order; zero means equal for ordering. A consistent comparator must be transitive and antisymmetric.','Implementation-dependent — ECMAScript does not require a specific time bound','O(n) returned copy; engine workspace implementation-dependent','Do not assume default sort is numeric or a specific engine sorting algorithm.',
(a,e=()=>{})=>{const b=[...a];b.sort((x,y)=>{e('Compare numeric pair',{array:[...b],x,y});return x-y;});e('Sorted result',{array:b});return b;},
[[[10,2,1],[1,2,10]],[[],[]],[[7],[7]],[[3,-1,3],[-1,3,3]]],
`What is numeric ascending comparator?|a - b|a > b|String(a)|b - a
Does sort mutate receiver?|Yes|No, returns only a copy|Only for strings|Only in strict mode
What does comparator zero mean?|Equal in sort ordering|Delete both|Always place a before every item|Throw
What does modern ECMAScript require?|Stable sorting|A particular quicksort|Always O(n) runtime|No comparator`);
T('Patterns','Two pointers: pair sum in sorted array','two-pointers',
'For sorted numbers find two distinct positions whose sum equals target. If the sum is too small advance left; if too large decrement right.','No discarded pair can reach target with the remaining opposite pointer because sorted order bounds sums.','O(n) — pointers move inward at most n times','O(1) — two indexes','Requires sorted input; do not reuse the same index.',
({a,target},e=()=>{})=>{let l=0,r=a.length-1;while(l<r){const s=a[l]+a[r];e('Compare pair sum',{array:a,left:l,right:r,sum:s,target},[l,r]);if(s===target)return [l,r];if(s<target)l++;else r--;}return [];},
[[{a:[1,2,4,6,9],target:8},[1,3]],[{a:[],target:0},[]],[{a:[3,3],target:6},[0,1]],[{a:[1,3],target:8},[]]],
`Which pointer moves when sum is too small?|Left moves right|Right moves left|Both become zero|No pointer moves
Which property is necessary?|Sorted ascending input|All values unique|All values positive only|Random access to graph
Why use l < r?|Distinct positions|Allow one item twice|Skip first index always|Stop at largest number
What does empty returned array mean?|No pair found|Pair at index zero|All pairs found|Input was necessarily empty`);
T('Patterns','Fast and slow pointers: cycle detection','cycle-detection',
'Floyd cycle detection uses two pointers on next links. Slow advances one link and fast two. Inside a cycle, they eventually meet. Here indices represent linked nodes and -1 means null.','If no cycle exists, fast reaches null; in a cycle the relative distance shrinks by one modulo cycle length.','O(n) — at most linear visits in reachable nodes','O(1) — two pointers','Check fast and its next before jumping; meeting alone does not identify entry without the second phase.',
(next,e=()=>{})=>{if(!next.length)return false;let slow=0,fast=0;while(fast!==-1&&next[fast]!==-1){slow=next[slow];fast=next[next[fast]];e('Advance slow once, fast twice',{next,slow,fast},[slow,fast]);if(slow===fast)return true;}return false;},
[[[1,2,3,1],true],[[1,2,-1],false],[[0],true],[[],false]],
`How far does fast move?|Two links per iteration|One link|Three links always|One array position regardless of next
What means no cycle?|Fast reaches null|Slow first reaches head|The array is sorted|The values repeat
Why can duplicate values not prove a cycle?|Node identity/links determine cycles|All duplicate values are null|Values always unique|A cycle requires zero values
How is cycle entry found after meeting?|Restart one pointer at head and move both one step until meeting|Keep fast moving twice only|Sort nodes|Delete cycle`);
T('Patterns','Fixed-size sliding window','fixed-window',
'Maintain a rolling sum over k consecutive values. When moving right, add the entering value and subtract the leaving value. Avoid recalculating each window from scratch.','After processing r>=k-1, sum equals the sum of the last k contiguous elements.','O(n) — each value enters/leaves at most once','O(1) — rolling sum and maximum','Return null for invalid k; initialize max from first complete window, not zero.',
({a,k},e=()=>{})=>{if(k<1||k>a.length)return null;let s=0,best=-Infinity;for(let r=0;r<a.length;r++){s+=a[r];if(r>=k)s-=a[r-k];if(r>=k-1)best=Math.max(best,s);e('Slide window',{array:a,left:Math.max(0,r-k+1),right:r,sum:s,best:best===-Infinity?null:best},[r]);}return best;},
[[{a:[2,1,5,1,3,2],k:3},9],[{a:[-3,-2,-1],k:2},-3],[{a:[2],k:2},null],[{a:[5],k:1},5]],
`What is removed when right index r>=k?|a[r-k]|a[r]|a[r-1] always|The maximum value
What is contiguous window?|Consecutive positions|Any subset|Only sorted values|An unordered Set
Why initialize from a complete window?|All windows may have negative sums|To always return zero|To skip the first value|To sort first
When is k invalid?|k < 1 or k > length|k equals length|k equals 1|k is odd`);
T('Patterns','Variable sliding window: longest unique substring','variable-window',
'Grow a window while letters are unique; if the next symbol already appeared inside, move left past its previous index. Store last-seen positions for each symbol.','Current window contains no duplicate code points; left never moves backward.','O(n) expected — one pass with Map','O(k+n) — code point array plus distinct-symbol Map','Use max(left,lastSeen+1); a repeated symbol outside the window must not shrink left backward.',
(s,e=()=>{})=>{const a=Array.from(s),last=new Map();let l=0,best=0;for(let r=0;r<a.length;r++){if(last.has(a[r]))l=Math.max(l,last.get(a[r])+1);last.set(a[r],r);best=Math.max(best,r-l+1);e('Adjust unique window',{array:a,left:l,right:r,best},[l,r]);}return best;},
[['abcabcbb',3],['',0],['bbbbb',1],['abba',2]],
`When must left move?|Previous occurrence lies inside current window|Every new character|Character never seen|Only when window empty
Why use Math.max for left?|Never move left backward|Make substring always full length|Sort code points|Remove every duplicate globally
What is stored in Map?|Last index of each symbol|Only frequencies of all substrings|Sorted symbols|The answer only
What does best measure?|Maximum length of a contiguous unique window|Number of different substrings|All distinct symbols in string|Length of Map always`);
T('Patterns','Kadane algorithm: maximum subarray sum','kadane',
'At each item choose whether to extend current best ending-here subarray or start fresh at current value. Track overall maximum separately. Empty input returns null; nonempty result must use at least one item.','ending is maximum sum of a nonempty subarray ending at current index.','O(n) — one pass','O(1) — ending and best','Initializing best to zero gives wrong results on all-negative arrays.',
(a,e=()=>{})=>{if(!a.length)return null;let end=a[0],best=end;for(let i=1;i<a.length;i++){end=Math.max(a[i],end+a[i]);best=Math.max(best,end);e('Extend or restart',{array:a,ending:end,best},[i]);}return best;},
[[[-2,1,-3,4,-1,2,1,-5,4],6],[[],null],[[-5,-2,-9],-2],[[1,2],3]],
`What does ending represent?|Best nonempty subarray ending here|Best prefix always|Minimum value|Number of positive items
When start a new subarray?|Current item alone beats extending|Always after a positive value|Every other index|Only when array sorted
Why track best separately?|Optimal subarray may end earlier|The last item is always best|It controls recursion|It sorts keys
What is returned for all-negative input?|Largest single element|0 always|null always|Smallest element`);
T('Patterns','Interval merging','merge-intervals',
'Sort intervals by start, then scan. Merge overlapping closed intervals by extending current end to max end; otherwise start a new result interval.','Output contains disjoint ordered intervals covering exactly processed intervals.','O(n log n) with typical comparison sorting plus O(n) scan','O(n) — copied intervals and output','Specify whether touching intervals merge; this implementation uses closed intervals, so start<=end merges.',
(a,e=()=>{})=>{const b=a.map(x=>[...x]).sort((x,y)=>x[0]-y[0]),out=[];for(const [l,r] of b){const prev=out.at(-1);if(prev&&l<=prev[1])prev[1]=Math.max(prev[1],r);else out.push([l,r]);e('Merge or append interval',{intervals:b,merged:out});}return out;},
[[[[1,3],[2,6],[8,10],[9,12]],[[1,6],[8,12]]],[[],[]],[[[1,2],[2,3]],[[1,3]]],[[[4,5],[1,2]],[[1,2],[4,5]]]],
`Which ordering enables one scan?|Sort by start|Sort by interval length only|Random ordering|Sort by CSS color
When merge closed intervals?|New start <= current end|New start > current end|Only equal starts|Never touching intervals
How update end?|max(currentEnd,newEnd)|min(currentEnd,newEnd)|newStart|Always currentEnd+1
What does copy protect?|Original nested intervals from mutation|Guaranteed O(1) sorting|No comparisons|All intervals become equal`);
T('Recursion','Recursion, base cases and call stack','recursion-basics','A recursive function reduces a problem toward a base case. Each pending invocation has its own arguments and return point. Sum integers 1..n to visualize calls and unwinding.','sum(n)=n+sum(n-1), with sum(0)=0. Nonnegative n strictly decreases.','O(n) — n+1 calls','O(n) — call stack','JavaScript implementations may have finite call-stack limits; use iteration for very deep recursion.',
(n,e=()=>{})=>{function sum(x){e('Enter sum('+x+')',{n:x,phase:'call'});if(x===0)return 0;const result=x+sum(x-1);e('Return '+result,{n:x,result,phase:'return'});return result;}return sum(n);},
[[4,10],[0,0],[1,1],[6,21]],
`What prevents infinite recursion?|A reachable base case and progress|A larger input every call|An array copy alone|A global variable
What remains on the call stack?|Pending invocations and return context|Only final output|All browser tabs|Only source text
What is sum(0) here?|0|1|undefined|-1
Why might deep recursion fail?|Finite stack size|Number always becomes BigInt|Arrays cannot be used|The function is pure`);
T('Recursion','Divide and conquer','divide-conquer','Divide a problem into smaller independent subproblems, solve each, combine. Find the maximum by splitting the range and combining maxima. Distinguish overlapping DP subproblems.','Each recursive interval returns its own maximum; combining two maxima yields the whole interval maximum.','O(n) — all leaves and internal combine nodes','O(log n) — balanced recursion stack','Do not duplicate overlapping work unnecessarily; handle the empty input separately.',
(a,e=()=>{})=>{if(!a.length)return null;function max(l,r){if(l===r)return a[l];const m=l+Math.floor((r-l)/2);e('Split interval',{array:a,left:l,mid:m,right:r},[l,m,r]);const result=Math.max(max(l,m),max(m+1,r));e('Combine maxima',{left:l,right:r,result});return result;}return max(0,a.length-1);},
[[[4,1,9,2],9],[[],null],[[3],3],[[-8,-2],-2]],
`What does combine do?|Combine solutions to smaller subproblems|Always concatenate unsorted values|Forget recursive results|Remove the input
Why is maximum O(n)?|Each leaf and combine node is visited|It discards half without examining it|It sorts first|It hashes every pair
What determines stack depth here?|Balanced interval splits|Maximum array value|Number of duplicates|Sort comparator
When is DP preferable?|Subproblems overlap and results can be reused|Subproblems are always independent|No recursion allowed ever|Only strings`);
T('Backtracking','Backtracking: choose, explore, undo','backtracking',
'Backtracking explores candidate decisions and abandons invalid branches. Restore the partial state after recursive exploration. Example generates subsets whose sum equals a target, with nonnegative integers to permit pruning.',
'The selected path contains exactly the chosen prefix elements; undo restores the parent state.',
'O(2^n × n) worst including result copies','O(n) active path/stack plus result storage','Pruning by sum>target is invalid when negative numbers are allowed; duplicate positions can yield repeated value combinations.',
({a,target},e=()=>{})=>{const out=[],p=[];function dfs(i,s){e('Explore decision',{array:a,index:i,path:p,sum:s});if(s>target)return;if(i===a.length){if(s===target)out.push([...p]);return;}p.push(a[i]);dfs(i+1,s+a[i]);p.pop();dfs(i+1,s);}dfs(0,0);return out;},
[[{a:[1,2,3],target:3},[[1,2],[3]]],[{a:[],target:0},[[]]],[{a:[4],target:2},[]],[{a:[2,2],target:4},[[2,2]]]],
`What must happen after exploring a choice?|Undo that choice|Clear all unrelated results|Change the target|Sort every recursive call
Why copy path when saving?|Later backtracking mutates the path|Array identity never changes|Avoid all memory allocation|Duplicate each element
When is sum>target pruning safe here?|All remaining values are nonnegative|Negative values are permitted|Every item is a string|Always regardless of contract
What defines a branch?|A partial sequence of decisions|A CSS class|Only final output|A hash collision`);
T('Backtracking','Subsets and power set','subsets','Every item has two choices: include or exclude. Explore both to generate all 2^n position-based subsets, including the empty set.','At index i the path records choices for positions [0,i).','O(n×2^n) including output copies','O(n) stack/path plus O(n×2^n) output','Duplicate values yield duplicate value-subsets unless the contract asks for unique combinations.',
(a,e=()=>{})=>{const out=[],p=[];function dfs(i){e('Decide item '+i,{array:a,path:p,index:i});if(i===a.length){out.push([...p]);return;}dfs(i+1);p.push(a[i]);dfs(i+1);p.pop();}dfs(0);return out;},
[[[1,2],[[],[2],[1],[1,2]]],[[],[[]]],[[5],[[],[5]]],[[1,1],[[],[1],[1],[1,1]]]],
`How many position subsets exist for n elements?|2^n|n!|n²|n+1
Which subset must be included?|Empty subset|Only full array|Only nonempty subsets|Only even-size subsets
What distinguishes subset from permutation?|Order of chosen positions is not rearranged|Every element must be used|Always length n|Always sorted by value
What does a leaf represent?|All include/exclude decisions complete|Only first decision|An invalid path always|A queue operation`);
T('Backtracking','Permutations','permutations','A permutation orders every input item. Select one unused position at each depth, recurse, then restore its availability. This lesson assumes distinct values.','Used flags match exactly the indices in the current path; a completed path contains n positions.','O(n×n!) including copies','O(n) stack/used/path plus output','Do not confuse combinations with arrangements; duplicates require duplicate-skipping logic.',
(a,e=()=>{})=>{const out=[],p=[],used=Array(a.length).fill(false);function dfs(){e('Choose unused position',{array:a,path:p,used});if(p.length===a.length){out.push([...p]);return;}for(let i=0;i<a.length;i++){if(used[i])continue;used[i]=true;p.push(a[i]);dfs();p.pop();used[i]=false;}}dfs();return out;},
[[[1,2],[[1,2],[2,1]]],[[],[[]]],[[3],[[3]]],[[1,2,3],[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]]],
`How many permutations of n distinct items?|n!|2^n|n²|n
Why use used flags?|Avoid reusing a position within a path|Keep input sorted|Store hash collision rates|Count only duplicates
When is a path complete?|Length n|Length 1 always|When sorted|When empty always
What is undone after recursion?|Path last value and used flag|Entire source array|The result list|All previous branches`);
T('Backtracking','Combinations: choose k elements','combinations','Combinations choose k items without considering order. Enumerate increasing positions; pruning when too few positions remain prevents needless branches.','Path indexes are strictly increasing so the same set of positions is not generated twice.','O(k·C(n,k)) output work plus traversal overhead','O(k) active path/stack plus output','Handle k=0 as one empty combination; k>n yields no combinations.',
({n,k},e=()=>{})=>{const out=[],p=[];function dfs(start){e('Choose next increasing value',{path:p,start,n,k});if(p.length===k){out.push([...p]);return;}for(let i=start;i<=n-(k-p.length)+1;i++){p.push(i);dfs(i+1);p.pop();}}if(k>=0&&k<=n)dfs(1);return out;},
[[{n:4,k:2},[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]],[{n:3,k:0},[[]]],[{n:2,k:3},[]],[{n:3,k:3},[[1,2,3]]]],
`What makes combinations unique here?|Increasing chosen indexes|Permute every selected item|Random choices|Reverse every path
What is C(n,0)?|1|0|n|n!
How to prune a branch?|Not enough remaining items to fill path|Path is currently sorted|Path has any item|n is even
What does k=0 produce?|One empty combination|No results|All singleton items|All permutations`);
T('Backtracking','N-Queens','n-queens','Place one queen per row so no queen shares a column or diagonal. Use Sets for used columns, row-col and row+col diagonal keys. Count valid placements.','Every partial placement contains nonattacking queens in earlier rows.','O(n!) upper search-tree scale, plus bookkeeping','O(n) — recursive placement and sets','Remove all three conflict keys when backtracking; represent diagonals consistently.',
(n,e=()=>{})=>{const c=new Set(),d1=new Set(),d2=new Set(),p=[];let count=0;function dfs(r){if(r===n){count++;e('Found solution',{queens:p,count});return;}for(let j=0;j<n;j++){if(c.has(j)||d1.has(r-j)||d2.has(r+j))continue;c.add(j);d1.add(r-j);d2.add(r+j);p.push([r,j]);e('Place queen',{queens:p,row:r,column:j});dfs(r+1);p.pop();c.delete(j);d1.delete(r-j);d2.delete(r+j);}}dfs(0);return count;},
[[4,2],[1,1],[2,0],[3,0]],
`Which conflict keys must be checked?|Column, row-col and row+col|Only row number|Only column parity|Only chessboard color
Why one queen per recursive row?|Rows are automatically distinct|Queens cannot move horizontally|Columns become irrelevant|Diagonal checks are unnecessary
When is a solution counted?|All n rows have a valid queen|First valid cell|Every failed branch|Only middle row
What must undo remove?|Column and both diagonals plus path|Only row|All solutions|Every board cell`);
T('Linked Lists','Singly linked list traversal','singly-linked-list','Nodes contain a value and next reference. Access is sequential, unlike random access arrays. Build nodes from input then traverse to null.','The pointer always identifies the next unvisited node; values emitted preserve link order.','O(n) — build and traverse','O(n) — constructed list and returned array; traversal O(1) workspace','Distinguish node identity from value; this traversal assumes an acyclic list.',
(a,e=()=>{})=>{let head=null,tail=null;for(const value of a){const node={value,next:null};if(tail)tail.next=node;else head=node;tail=node;}const out=[];for(let p=head;p;p=p.next){out.push(p.value);e('Visit next node',{list:a,visited:[...out],current:p.value});}return out;},
[[[7,2,9],[7,2,9]],[[],[]],[[4],[4]],[[1,1],[1,1]]],
`What does a singly linked node contain?|Value and next reference|Only numeric index|Two child references always|Entire array
What marks the end?|null next|Value zero|Maximum value|Head again in acyclic list
What is access to kth node from head?|O(k)|O(1) always|O(log k)|O(k²)
What determines traversal order?|Following next references|Sorting by value|Memory addresses in order|Hash map order`);
T('Linked Lists','Linked list insertion and deletion','linked-insert-delete',
'Changing a link can insert or delete after a known predecessor in O(1), but finding the predecessor costs O(n). Use a dummy node to simplify head operations. This example removes first match.','Nodes before the predecessor stay linked; bypass exactly the matched node.','O(n) — build/search/output; O(1) pointer update','O(n) list/output; O(1) search workspace','Do not lose the next reference or forget changing the head; remove first match only.',
({a,target},e=()=>{})=>{const dummy={next:null};let t=dummy;for(const v of a){t.next={value:v,next:null};t=t.next;}let p=dummy;while(p.next){e('Inspect successor',{list:a,value:p.next.value,target});if(p.next.value===target){p.next=p.next.next;e('Bypass matching node',{removed:target});break;}p=p.next;}const out=[];for(let n=dummy.next;n;n=n.next)out.push(n.value);return out;},
[[{a:[1,2,3,2],target:2},[1,3,2]],[{a:[1],target:1},[]],[{a:[],target:1},[]],[{a:[1,2],target:3},[1,2]]],
`How delete after known predecessor?|prev.next = prev.next.next|prev = null|Overwrite every value|Sort the list
Why use dummy node?|Uniform handling of head deletion|Add extra data to result|Make traversal random access|Avoid every allocation
What costs O(n)?|Finding predecessor by traversal|Assigning one next link|Reading head|Checking null
Which match is removed?|First encountered match|All matches|Last match always|Only maximum`);
T('Linked Lists','Reverse a linked list','linked-reversal','Reverse one next reference at a time with previous, current and saved next pointers. The original head becomes tail and previous becomes new head.','Previous points to reversed processed prefix; current points to unprocessed suffix, which stays reachable.','O(n) — one link per node','O(n) constructed list/output; O(1) reversal workspace','Save next before overwriting current.next or lose the rest of the list.',
(a,e=()=>{})=>{let head=null;for(let i=a.length-1;i>=0;i--)head={value:a[i],next:head};let prev=null,cur=head;while(cur){const next=cur.next;cur.next=prev;prev=cur;cur=next;const reversed=[];for(let p=prev;p;p=p.next)reversed.push(p.value);e('Reverse one next link',{reversed,remaining:cur?.value??null});}const out=[];for(let p=prev;p;p=p.next)out.push(p.value);return out;},
[[[1,2,3],[3,2,1]],[[],[]],[[5],[5]],[[2,2,1],[1,2,2]]],
`Which reference is saved before rewriting?|current.next|head.value|Array length|Previous value only
What becomes new head?|Final previous pointer|Original head always|Original second node|Null always
Why track current separately?|Preserve unprocessed suffix|Sort node values|Count cycles|Allocate a new heap
What is reversal's extra pointer workspace?|O(1)|O(n²)|O(log n)|O(n) recursive frames in this iterative version`);
T('Linked Lists','Doubly linked list','doubly-linked-list','Each node has prev and next. Given node and neighboring links, deletion/insertion is constant-time. Maintain both directions and head/tail. Example traverses backward from tail.','For connected adjacent nodes x.next=y, y.prev=x. Head.prev and tail.next are null.','O(n) — construction and traversal','O(n) — nodes and output','Changing just next leaves inconsistent backward links.',
(a,e=()=>{})=>{let head=null,tail=null;for(const v of a){const node={value:v,prev:tail,next:null};if(tail)tail.next=node;else head=node;tail=node;e('Link both directions',{list:a,head:head.value,tail:tail.value});}const out=[];for(let p=tail;p;p=p.prev){out.push(p.value);e('Follow prev',{backward:out});}return out;},
[[[1,4,7],[7,4,1]],[[],[]],[[5],[5]],[[1,1],[1,1]]],
`Which fields enable backward traversal?|prev and next|Only next|Two child arrays|Priority only
What must be updated on removal?|Both adjacent directions and endpoints if needed|Only node.value|Only one random link|All values
What is head.prev in noncircular list?|null|tail always|head itself|0
What is traversal cost backward through n nodes?|O(n)|O(1) for all nodes|O(log n)|O(n²)`);
T('Linked Lists','Circular linked list','circular-linked-list','The tail links back to head instead of null. Useful for cyclic scheduling. Stop traversal after returning to the starting node or an explicit step budget.','After k steps the pointer follows k links around the same cycle.','O(n+k) — build plus k visits','O(n+k) — constructed list and output','A null-only loop never terminates on a valid nonempty circular list.',
({a,k},e=()=>{})=>{if(!a.length)return [];const nodes=a.map(value=>({value,next:null}));nodes.forEach((n,i)=>n.next=nodes[(i+1)%nodes.length]);let p=nodes[0];const out=[];for(let i=0;i<k;i++){out.push(p.value);e('Advance around cycle',{list:a,visited:out,current:p.value},[i%a.length]);p=p.next;}return out;},
[[{a:[1,2,3],k:5},[1,2,3,1,2]],[{a:[],k:4},[]],[{a:[7],k:3},[7,7,7]],[{a:[1,2],k:0},[]]],
`What does tail.next reference?|Head|null|Tail.prev always|A random node
Why avoid while(pointer!==null) alone?|Valid cycle never reaches null|The list is necessarily empty|Pointer is always a number|Links cannot be followed
How handle one node?|Its next points to itself|Its next must be null|Create an extra dummy value|Delete it
What is a use case?|Round-robin scheduling|Binary search of random indexes|Matrix transpose only|Password hashing`);
T('Stacks & Queues','Stack: LIFO and bracket validation','stack',
'A stack removes the most recently pushed item first. Use Array.push and pop; bracket validation pushes opening brackets and matches each closing against the top.','Stack contains unmatched opening brackets in encounter order.','O(n) — each symbol processed once','O(n) — unmatched opening brackets','Check stack underflow and require empty stack at end.',
(s,e=()=>{})=>{const stack=[],pair={')':'(',']':'[','}':'{'};for(const c of s){if('([{'.includes(c))stack.push(c);else if(c in pair){if(stack.pop()!==pair[c])return false;}e('Process '+c,{stack:[...stack],symbol:c});}return stack.length===0;},
[['{[()]}',true],['([)]',false],['',true],['((',false]],
`Which order does stack use?|LIFO|FIFO|Sorted order|Random order
What must closing bracket match?|Most recent unmatched opening|First opening always|Any opening|Last input character
Why check stack empty at end?|Unclosed openings invalidate result|All stacks must always be empty|It counts graph edges|It guarantees no duplicates
Which JS method removes top from array stack?|pop()|shift()|unshift()|slice(0,1)`);
T('Stacks & Queues','Queue: FIFO with head index','queue',
'A queue processes the oldest enqueued item first. Array.shift may move remaining elements; use a head index or ring buffer. Simulate add/take commands.', 'Live queue occupies positions head through array.length-1; dequeuing advances head without shifting.', 'O(m) for m commands using typical amortized array push','O(m) — backing array and returned values','A long-running head-index queue needs periodic compaction or circular storage; empty dequeue returns null here.',
(ops,e=()=>{})=>{const q=[],out=[];let head=0;for(const [op,v] of ops){if(op==='add')q.push(v);else out.push(head<q.length?q[head++]:null);e('Queue '+op,{queue:q.slice(head),head,output:out});}return out;},
[[[['add',4],['add',2],['take'],['take']],[4,2]],[[],[]],[[['take']],[null]],[[['add',1],['take'],['add',3],['take']],[1,3]]],
`Which item leaves first?|Oldest enqueued item|Newest item|Smallest item always|Random item
Why avoid shift for large queues?|Removal may shift many elements|It cannot remove anything|It always reverses array|It is not JS
What identifies the next live value?|head index|array.length always|Last element|Index -1
How reclaim consumed storage?|Compact periodically or use ring buffer|Never advance head|Sort after each removal|Add more nulls`);
T('Stacks & Queues','Deque and circular buffer','deque',
'A deque supports both ends. A fixed-size circular buffer wraps indexes with modulo; store size to distinguish empty and full. Commands addFront/addBack/popFront/popBack. Full insert is ignored by this teaching contract.','Logical position i maps to (head+i)%capacity; size stays within [0,capacity].','O(m) — O(1) per command','O(capacity+m) — ring plus output','Normalize negative remainder when moving head left; specify overflow policy.',
({capacity,ops},e=()=>{})=>{const b=Array(capacity).fill(null),out=[];let h=0,n=0;for(const [op,v] of ops){if(op==='addFront'&&n<capacity){h=(h-1+capacity)%capacity;b[h]=v;n++;}else if(op==='addBack'&&n<capacity){b[(h+n)%capacity]=v;n++;}else if(op==='popFront'){if(n){out.push(b[h]);b[h]=null;h=(h+1)%capacity;n--;}else out.push(null);}else if(op==='popBack'){if(n){const i=(h+n-1)%capacity;out.push(b[i]);b[i]=null;n--;}else out.push(null);}e(op,{buffer:b,head:h,size:n});}return out;},
[[{capacity:3,ops:[['addBack',1],['addFront',2],['popBack'],['popFront']]},[1,2]],[{capacity:1,ops:[['popFront']]},[null]],[{capacity:2,ops:[['addBack',5],['addBack',6],['popFront'],['addBack',7],['popBack']]},[5,7]],[{capacity:1,ops:[['addBack',4],['addBack',9],['popBack']]},[4]]],
`Which operations distinguish deque from FIFO queue?|Insert and remove at both ends|Sort on every operation|Only remove oldest|Only insert
How wrap index?|Modulo capacity|Multiply by capacity|Divide without flooring|Use -1 always
Why track size?|Distinguish empty and full|Sort the elements|Compute hash value|Count CSS styles
What happens to insert on full in this example?|Ignored by stated contract|Overwrites arbitrary oldest always|Doubles automatically|Throws always`);
T('Stacks & Queues','Monotonic stack: next greater element','monotonic-stack',
'Maintain decreasing values via a stack of unresolved indexes. A new greater element resolves all strictly smaller values on top. This is an amortized linear scan.','Every stacked index has not yet found a greater value to its right; stack values are nonincreasing.','O(n) — each index pushed/popped at most once','O(n) — stack and output','Use strict > for strictly greater; equal values do not resolve each other.',
(a,e=()=>{})=>{const stack=[],out=Array(a.length).fill(-1);for(let i=0;i<a.length;i++){while(stack.length&&a[i]>a[stack.at(-1)]){const j=stack.pop();out[j]=a[i];e('Resolve next greater',{array:a,stack,output:out},[j,i]);}stack.push(i);e('Push unresolved index',{array:a,stack,output:out},[i]);}return out;},
[[[2,1,2,4,3],[4,2,4,-1,-1]],[[],[]],[[3,3],[-1,-1]],[[1,2,3],[2,3,-1]]],
`What does stack hold here?|Unresolved indexes|Only resolved values|The entire sorted array|A FIFO queue
When pop top?|Current value is strictly greater|Current value equals top always|Current value smaller|Always once per iteration
Why is nested while amortized linear?|Each index can be popped once|It executes n times for every item|It sorts every pass|It skips all input
What is default result if no greater value?| -1|0 always|The same index|The last value`);
T('Stacks & Queues','Monotonic deque: sliding maximum','monotonic-deque',
'Maintain indexes in decreasing value order. Remove expired indexes from front and dominated values from back; front is maximum for the current window. Head index avoids Array.shift.','Live deque indexes belong to the current window and values decrease from front to back.','O(n) — every index inserted and removed at most once','O(n) backing array; logical deque O(k), output O(n-k+1)','Remove expired indexes before using front; use a reusable ring buffer for bounded physical storage.',
({a,k},e=()=>{})=>{if(k<1||k>a.length)return [];const d=[],out=[];let h=0;for(let i=0;i<a.length;i++){while(h<d.length&&d[h]<=i-k)h++;while(h<d.length&&a[d.at(-1)]<=a[i])d.pop();d.push(i);if(i>=k-1)out.push(a[d[h]]);e('Maintain candidate maxima',{array:a,deque:d.slice(h),output:out},[i,d[h]]);}return out;},
[[{a:[1,3,-1,-3,5,3,6,7],k:3},[3,3,5,5,6,7]],[{a:[1],k:1},[1]],[{a:[],k:1},[]],[{a:[4,4,2],k:2},[4,4]]],
`Where is maximum candidate?|Deque front|Deque back always|Last input index always|Smallest value
Which indexes expire?|index <= i-k|index >= i|index === i+1|All equal values
Why remove dominated tail values?|They cannot beat newer larger values in later windows|They are necessarily outside window|They are not integers|It reverses order
What is logical deque size bound?|k|n²|Always 1|0`);
T('Trees','Binary tree representation and terminology','binary-tree',
'A tree is a connected acyclic hierarchy; root has no parent, leaf has no children. A binary node has at most two children, not necessarily ordered. Here an array uses heap-style indexes with null marking missing nodes.',
'Only non-null nodes connected to root through non-null ancestors are visited. Height counts edges; empty height -1.',
'O(n) — visit reachable nodes','O(h) recursion stack; h can be n-1','An arbitrary sparse level-order encoding must define its index convention; this uses 2i+1 and 2i+2.',
(a,e=()=>{})=>{function h(i){if(i>=a.length||a[i]===null)return -1;const height=1+Math.max(h(2*i+1),h(2*i+2));e('Compute node height',{tree:a,index:i,height},[i]);return height;}return h(0);},
[[[7,2,9,1,4],2],[[],-1],[[5],0],[[1,null,2,null,null,3],2]],
`What is maximum children of binary node?|2|1|3|Unlimited
What defines a leaf?|No children|Always smallest value|Root always|Exactly two children
What is height of singleton in edge convention?|0|1|-1|2
Is every binary tree a BST?|No|Yes always|Only if complete|Only when balanced`);
T('Trees','Preorder traversal','preorder',
'Preorder visits root, left subtree, then right subtree. It is useful for serializing structure with explicit null markers and recursive copy. Example uses indexed binary-tree representation.',
'When visit starts, root of that subtree is emitted before either child.',
'O(n) — visit each reachable node','O(h) stack plus O(n) output','Do not confuse preorder with breadth-first; a preorder values list alone may not uniquely reconstruct arbitrary tree.',
(a,e=()=>{})=>{const out=[];function visit(i){if(i>=a.length||a[i]===null)return;out.push(a[i]);e('Visit root first',{tree:a,order:out},[i]);visit(2*i+1);visit(2*i+2);}visit(0);return out;},
[[[1,2,3,4,5],[1,2,4,5,3]],[[],[]],[[7],[7]],[[1,null,3],[1,3]]],
`Which order is preorder?|Root, left, right|Left, root, right|Left, right, root|Level by level
What occurs before visiting both children?|Emit current root|Sort subtree|Delete root|Visit last leaf
What helps reconstruct serialized tree structure?|Null markers or other structural information|Only sorted values|Only length|Only last value
What determines recursive space?|Tree height|Largest node value|Number of duplicate keys|Array data type`);
T('Trees','Inorder traversal','inorder','Inorder visits left, root, right. BST inorder gives sorted values under its ordering contract; arbitrary binary tree does not guarantee sorted output.','A node is emitted after its entire left subtree and before its right subtree.','O(n) — each reachable node once','O(h) stack plus output','Do not assume any binary tree is a BST; null children terminate recursion.',
(a,e=()=>{})=>{const out=[];function visit(i){if(i>=a.length||a[i]===null)return;visit(2*i+1);out.push(a[i]);e('Visit between children',{tree:a,order:out},[i]);visit(2*i+2);}visit(0);return out;},
[[[4,2,6,1,3,5,7],[1,2,3,4,5,6,7]],[[],[]],[[3,7,1],[7,3,1]],[[8],[8]]],
`Which order is inorder?|Left, root, right|Root, left, right|Left, right, root|Breadth-first
When is inorder output sorted?|Tree satisfies BST ordering|Every binary tree|Every heap|Every graph
Where is root relative to left subtree?|After all left values|Before them|Never emitted|After both subtrees
What ends a recursion branch?|Missing child|Duplicate value|Root value zero|Odd depth`);
T('Trees','Postorder traversal','postorder','Postorder visits left, right, root. Useful when computing a node from child results, e.g. deleting trees, subtree size, expression evaluation.','Each node is emitted only after both existing child subtrees have completed.','O(n) — visit all reachable nodes','O(h) stack plus output','Beware of confusing last node with last array index; root is last when tree is nonempty.',
(a,e=()=>{})=>{const out=[];function visit(i){if(i>=a.length||a[i]===null)return;visit(2*i+1);visit(2*i+2);out.push(a[i]);e('Visit after both children',{tree:a,order:out},[i]);}visit(0);return out;},
[[[1,2,3,4,5],[4,5,2,3,1]],[[],[]],[[7],[7]],[[1,null,3],[3,1]]],
`What is postorder?|Left, right, root|Root, left, right|Left, root, right|Level order
Which node appears last?|Root|Leftmost leaf always|Rightmost leaf always|Minimum value
Which task naturally uses postorder?|Compute subtree values from children|Read only root first|Binary search sorted array|FIFO scheduling
Why base case matters?|Missing child must return immediately|All nodes have children|Null is a value to compare always|Every tree is complete`);
T('Trees','Level order traversal (BFS)','level-order','Breadth-first traversal visits nodes by increasing depth using a FIFO queue. Enqueue only present children. Here the output groups values per level.','Queue contains unprocessed nodes; each level processes the number present at its beginning.','O(n) — every node enqueued once','O(n) backing queue/output, logical queue O(max width)','If appending while looping, capture current level size before processing it.',
(a,e=()=>{})=>{if(!a.length||a[0]===null)return [];const q=[0],levels=[];let h=0;while(h<q.length){const end=q.length,row=[];while(h<end){const i=q[h++];row.push(a[i]);for(const j of [2*i+1,2*i+2])if(j<a.length&&a[j]!==null)q.push(j);e('Visit level node',{tree:a,queue:q.slice(h),currentLevel:row},[i]);}levels.push(row);}return levels;},
[[[1,2,3,4,5],[[1],[2,3],[4,5]]],[[],[]],[[7],[[7]]],[[1,null,3],[[1],[3]]]],
`Which structure gives BFS order?|FIFO queue|LIFO stack always|Sorted map|Random array
Why capture end of queue at level start?|Distinguish current level from newly enqueued children|Sort child values|Drop leaves|Count all vertices twice
What is max live queue related to?|Tree width|Smallest node key|Maximum key|String length
Is BFS same as preorder?|No, BFS visits by depth|Yes always|Only for empty tree|Only for BST`);
T('Trees','Binary search tree insertion and search','bst-search','BST stores keys smaller on left and larger on right. This version ignores duplicates. Build from insertion order, then follow comparisons to find target.','At each search node target can lie in only one subtree under global BST ordering.','O(h) search; build O(nh), worst O(n²) on skewed insertion','O(n) tree and O(1) iterative search workspace','Balanced trees give logarithmic height; plain BST does not guarantee balance.',
({a,target},e=()=>{})=>{let root=null;for(const v of a){const node={v,left:null,right:null};if(!root){root=node;continue;}let p=root;while(true){if(v===p.v)break;const k=v<p.v?'left':'right';if(!p[k]){p[k]=node;break;}p=p[k];}}let p=root;while(p){e('Compare BST node',{keys:a,node:p.v,target});if(p.v===target)return true;p=target<p.v?p.left:p.right;}return false;},
[[{a:[8,3,10,1,6,14],target:6},true],[{a:[],target:1},false],[{a:[1,2,3],target:4},false],[{a:[5,5],target:5},true]],
`Which subtree contains keys smaller than node?|Left|Right|Both always|Neither
Which input order can skew plain BST?|Already sorted keys|Perfect median-first order|No keys|Only random balanced sequences
What determines search time?|Height h|Total key sum|Array width|Number of HTML elements
How are duplicates handled here?|Ignored|Always placed right|Counted in node|Rejected with throw`);
T('Trees','BST deletion: leaf, one child, two children','bst-delete','Delete leaf by returning null, one-child node by promoting child, two-child node by replacing with inorder successor (minimum of right subtree) then removing successor. Return updated root.','Every retained subtree remains a valid BST and contains all remaining distinct keys.','O(h) deletion; build O(nh); final traversal O(n)','O(n) tree/output plus O(h) recursive stack','Return replacement roots from recursive calls; deleting root needs updating the top-level variable.',
({a,target},e=()=>{})=>{function ins(p,v){if(!p)return {v,l:null,r:null};if(v<p.v)p.l=ins(p.l,v);else if(v>p.v)p.r=ins(p.r,v);return p;}function del(p,v){if(!p)return null;e('Inspect deletion candidate',{node:p.v,target:v});if(v<p.v)p.l=del(p.l,v);else if(v>p.v)p.r=del(p.r,v);else{if(!p.l)return p.r;if(!p.r)return p.l;let s=p.r;while(s.l)s=s.l;p.v=s.v;p.r=del(p.r,s.v);}return p;}let root=null;for(const v of a)root=ins(root,v);root=del(root,target);const out=[];function walk(p){if(p){walk(p.l);out.push(p.v);walk(p.r);}}walk(root);e('Inorder after deletion',{array:out});return out;},
[[{a:[8,3,10,1,6,14],target:8},[1,3,6,10,14]],[{a:[1],target:1},[]],[{a:[1,2],target:1},[2]],[{a:[4,2,6],target:9},[2,4,6]]],
`How delete a leaf?|Replace its reference with null|Keep node and delete parent|Insert another node|Reverse tree
What is inorder successor?|Minimum key in right subtree|Maximum key in right subtree|Root always|First inserted key
How delete one-child node?|Promote its child|Remove child too|Duplicate node|Make root null always
Why return updated root?|Deletion may replace subtree root|Values always sorted arrays|Recursive calls cannot return objects|JavaScript cannot assign references`);
T('Trees','Tree height and balance check','tree-balance','A height-balanced binary tree has left/right subtree heights differing by at most one at every node. Compute heights bottom-up; propagate a failure sentinel.','A successful return gives subtree height; null means some visited node violated balance.','O(n) — each node once','O(h) — recursion stack','Checking only root balance misses violations deeper in the tree.',
(a,e=()=>{})=>{function h(i){if(i>=a.length||a[i]===null)return -1;const l=h(2*i+1),r=h(2*i+2);e('Compare child heights',{tree:a,index:i,leftHeight:l,rightHeight:r},[i]);if(l===null||r===null||Math.abs(l-r)>1)return null;return 1+Math.max(l,r);}return h(0)!==null;},
[[[1,2,3,4],true],[[1,2,null,3],false],[[],true],[[4],true]],
`Where must balance hold?|Every node|Only root|Only leaves|Only first level
What is allowed height difference?|At most one|At least two|Exactly zero always|Arbitrary
Why bottom-up?|Reuse child height results|Sort values|Avoid checking children|Visit root only
What is empty tree balance?|Balanced|Unbalanced always|Throws|Undefined`);
T('Trees','AVL tree rotations and insertion','avl-tree','AVL maintains BST order and balance factor height(left)-height(right) in {-1,0,1}. Update heights after insert; rotate the first unbalanced nodes on return. LL/RR use single rotation, LR/RL double rotation.','Rotations preserve inorder key order and restore local height balance.','O(log n) per insert for AVL; O(n log n) build','O(n) nodes plus O(log n) recursion','Update demoted node height before promoted node; duplicates are ignored.',
(a,e=()=>{})=>{const H=p=>p?.h??0;const fix=p=>p.h=1+Math.max(H(p.l),H(p.r));function R(p){const q=p.l;p.l=q.r;q.r=p;fix(p);fix(q);e('Right rotation',{root:q.v,child:p.v});return q;}function L(p){const q=p.r;p.r=q.l;q.l=p;fix(p);fix(q);e('Left rotation',{root:q.v,child:p.v});return q;}function ins(p,v){if(!p)return {v,h:1,l:null,r:null};if(v<p.v)p.l=ins(p.l,v);else if(v>p.v)p.r=ins(p.r,v);else return p;fix(p);const b=H(p.l)-H(p.r);e('Check AVL balance',{node:p.v,balance:b});if(b>1){if(v>p.l.v)p.l=L(p.l);return R(p);}if(b<-1){if(v<p.r.v)p.r=R(p.r);return L(p);}return p;}let root=null;for(const v of a)root=ins(root,v);return root?.v??null;},
[[[30,20,10],20],[[10,20,30],20],[[30,10,20],20],[[10,30,20],20]],
`What balance factors are valid?| -1, 0, 1|0 only|Any integer|2 or more
How repair left-left imbalance?|Right rotation|Left rotation|Delete root|Swap values only
How repair left-right case?|Left rotation of left child then right at node|Two right rotations always|Only left at node|Insert duplicate
What must rotations preserve?|BST inorder ordering|Exact root identity always|All original parent references|Original height always`);
T('Trees','Red-black tree: color invariants and insertion repair','red-black-tree','Red-black trees balance BSTs using red/black colors: root and null leaves black, red nodes have black children, and every downward root-to-null path has equal black count. This executable left-leaning variant uses rotations and color flips.','No right-leaning red links, no consecutive red links, consistent black height and BST order after repair.','O(log n) per insert; O(n log n) build','O(n) nodes plus O(log n) recursive stack','Left-leaning implementation differs from classic parent-pointer cases; deletion uses additional move-red operations not shown in this insertion lesson.',
(a,e=()=>{})=>{const red=p=>!!p&&p.red;function L(p){const q=p.r;p.r=q.l;q.l=p;q.red=p.red;p.red=true;e('Rotate red link left',{root:q.v});return q;}function R(p){const q=p.l;p.l=q.r;q.r=p;q.red=p.red;p.red=true;e('Rotate red link right',{root:q.v});return q;}function ins(p,v){if(!p)return {v,red:true,l:null,r:null};if(v<p.v)p.l=ins(p.l,v);else if(v>p.v)p.r=ins(p.r,v);if(red(p.r)&&!red(p.l))p=L(p);if(red(p.l)&&red(p.l.l))p=R(p);if(red(p.l)&&red(p.r)){p.red=!p.red;p.l.red=!p.l.red;p.r.red=!p.r.red;e('Flip colors',{node:p.v});}return p;}let root=null;for(const v of a){root=ins(root,v);root.red=false;e('Root black',{root:root.v});}const out=[];function walk(p){if(p){walk(p.l);out.push(p.v);walk(p.r);}}walk(root);return out;},
[[[3,2,1,4],[1,2,3,4]],[[],[]],[[5],[5]],[[2,1,2],[1,2]]],
`Which color must root have?|Black|Red|Transparent|Either always
Can red node have red child?|No|Yes always|Only if both are leaves|Only when root red
What must be equal along root-to-null paths?|Number of black nodes|Total number of nodes exactly|Sum of keys|Number of rotations
What does color flip help represent?|Splitting a temporary 4-node in left-leaning formulation|Sorting numeric values by color|Deleting every leaf|Removing BST order`);
T('Trees','Lowest common ancestor in a binary tree','lca','The lowest common ancestor of two existing nodes is the deepest node that is ancestor of both, allowing a node to be its own ancestor. This example uses unique keys and recursive postorder.','A subtree returns null, one found target, or the LCA when both targets are present.','O(n) worst — may visit all nodes','O(h) recursive stack','This simple version assumes both keys exist and are distinct; otherwise verify existence separately.',
({a,p,q},e=()=>{})=>{function f(i){if(i>=a.length||a[i]===null)return null;const v=a[i];e('Inspect ancestor candidate',{tree:a,node:v,p,q},[i]);if(v===p||v===q)return v;const l=f(2*i+1),r=f(2*i+2);return l!==null&&r!==null?v:l??r;}return f(0);},
[[{a:[3,5,1,6,2,0,8],p:6,q:2},5],[{a:[1,2,3],p:2,q:3},1],[{a:[1,2,3],p:1,q:3},1],[{a:[4,2,6,1,3],p:1,q:6},4]],
`When left and right return different targets?|Current node is LCA|Always left target|Always right target|Return null
Can an ancestor be one target itself?|Yes|No|Only if leaf|Only if root absent
What assumption is made about target keys?|Both exist and are distinct|They never exist|They are random indexes only|They must be adjacent
What type of traversal combines subtree findings?|Postorder-style recursion|Array default sort|Queue pop only|Hash collision`);
T('Advanced Trees','Trie (prefix tree)','trie','Each edge represents a character. Nodes store child maps and a terminal flag. Insert each word; prefix existence differs from full-word existence.','Following a prefix reaches the unique node representing that prefix if it exists.','O(total inserted code points + query length) expected with Map','O(total distinct prefix edges) — trie nodes','A prefix node may not be terminal; do not confuse startsWith and full search.',
({words,query,prefix},e=()=>{})=>{const root={end:false,ch:new Map()};for(const word of words){let p=root;for(const c of word){if(!p.ch.has(c))p.ch.set(c,{end:false,ch:new Map()});p=p.ch.get(c);e('Follow or create edge',{word,character:c});}p.end=true;}let p=root;for(const c of query){if(!p.ch.has(c))return false;p=p.ch.get(c);e('Follow query edge',{query,character:c,terminal:p.end});}return prefix||p.end;},
[[{words:['cat','car','dog'],query:'ca',prefix:true},true],[{words:['cat'],query:'ca',prefix:false},false],[{words:['a'],query:'a',prefix:false},true],[{words:[],query:'x',prefix:true},false]],
`What does terminal flag mean?|A complete stored word ends here|Node has no children always|Prefix cannot be extended|Root is red
How can two words share memory?|Shared prefix edges|Same last letter only|Identical length|Random hash value
How check prefix existence?|Follow all prefix edges successfully|Require terminal flag always|Sort all words|Reverse query
What controls lookup time?|Query length and child lookup cost|All stored words necessarily|n squared|Tree numeric maximum`);
T('Advanced Trees','Segment tree: point update and range sum','segment-tree','A segment tree stores aggregate for recursively divided index ranges. Build bottom-up in a power-of-two padded array, update a leaf and its ancestors, and query [l,r) by covering disjoint segments.','Each internal value equals the sum of its two children; chosen query segments exactly cover the requested interval.','O(n) build; O(log n) point update or range query','O(n) tree storage plus outputs','Use consistent half-open bounds. General lazy range updates need extra tags.',
({a,ops},e=()=>{})=>{let n=1;while(n<a.length)n*=2;const t=Array(2*n).fill(0),out=[];a.forEach((v,i)=>t[n+i]=v);for(let i=n-1;i;i--)t[i]=t[2*i]+t[2*i+1];for(const [op,x,y] of ops){if(op==='set'){let i=n+x;t[i]=y;while(i>1){i>>=1;t[i]=t[i*2]+t[i*2+1];}e('Update ancestors',{tree:t.slice(1),index:x});}else{let l=x+n,r=y+n,sum=0;while(l<r){if(l%2)sum+=t[l++];if(r%2)sum+=t[--r];e('Cover segments',{tree:t.slice(1),left:l,right:r,sum});l>>=1;r>>=1;}out.push(sum);}}return out;},
[[{a:[1,3,5,7],ops:[['sum',1,4],['set',1,9],['sum',0,2]]},[15,10]],[{a:[4],ops:[['sum',0,1]]},[4]],[{a:[],ops:[['sum',0,0]]},[0]],[{a:[2,-3,1],ops:[['sum',0,3]]},[0]]],
`What does each internal segment tree node store?|Aggregate of its child ranges|Only an arbitrary index|Hash of root|All original values as a string
What changes after point update?|Leaf and its ancestors|Every unrelated leaf always|Only root ignoring leaf|Array length
Which range convention is used?|Half-open [l,r)|Inclusive upper bound always|Open both ends|No bounds
Which operations are logarithmic?|Point update and associative range query|Build always O(log n)|Reading all values|Sorting entire input`);
T('Advanced Trees','Lazy propagation: range updates','lazy-segment-tree','Lazy propagation records a pending update on a covered node rather than visiting every leaf. Push pending addition to children only when partially visiting them. Store sums and lazy deltas.','Node sum already reflects all updates covering it; lazy value represents pending addition not yet distributed to children.','O(n) build; O(log n) per interval update/query','O(n) tree and lazy arrays','Scale range add by interval length for sums; push before descending; use inclusive query endpoints here.',
({a,ops},e=()=>{})=>{const n=a.length;if(!n)return ops.filter(x=>x[0]==='sum').map(()=>0);const t=Array(4*n).fill(0),z=Array(4*n).fill(0),out=[];function build(p,l,r){if(l===r){t[p]=a[l];return;}const m=(l+r)>>1;build(2*p,l,m);build(2*p+1,m+1,r);t[p]=t[2*p]+t[2*p+1];}function apply(p,l,r,d){t[p]+=(r-l+1)*d;z[p]+=d;}function push(p,l,r){if(z[p]&&l<r){const m=(l+r)>>1;apply(2*p,l,m,z[p]);apply(2*p+1,m+1,r,z[p]);z[p]=0;}}function update(p,l,r,x,y,d){if(x<=l&&r<=y){apply(p,l,r,d);e('Store pending range add',{left:l,right:r,delta:d,sum:t[p],lazy:z[p]});return;}push(p,l,r);const m=(l+r)>>1;if(x<=m)update(2*p,l,m,x,y,d);if(y>m)update(2*p+1,m+1,r,x,y,d);t[p]=t[2*p]+t[2*p+1];}function query(p,l,r,x,y){if(x<=l&&r<=y)return t[p];push(p,l,r);const m=(l+r)>>1;return (x<=m?query(2*p,l,m,x,y):0)+(y>m?query(2*p+1,m+1,r,x,y):0);}build(1,0,n-1);for(const [op,l,r,d] of ops){if(op==='add')update(1,0,n-1,l,r,d);else{const sum=query(1,0,n-1,l,r);out.push(sum);e('Read range sum',{left:l,right:r,sum});}}return out;},
[[{a:[1,2,3,4],ops:[['add',1,3,5],['sum',0,3],['sum',1,2]]},[25,15]],[{a:[1],ops:[['add',0,0,2],['sum',0,0]]},[3]],[{a:[2,2],ops:[['sum',0,1]]},[4]],[{a:[0,0,0],ops:[['add',0,2,1],['add',1,1,2],['sum',0,2]]},[5]]],
`What does a lazy tag represent?|Update pending distribution to children|A lost update|Leaf count only|A BFS parent
For add d over length L how change sum?|Add d×L|Add d only|Multiply old sum by d|Subtract L
When push a pending tag?|Before partially descending into children|After deleting root|Never|Only when building
Why avoid updating every leaf?|Maintain logarithmic range updates|Change sum semantics|Sort indexes|Create duplicates`);
T('Advanced Trees','Fenwick tree (binary indexed tree)','fenwick-tree','Fenwick tree supports prefix sums and point increments in O(log n). Use 1-based indexes; i & -i isolates the least significant set bit and determines a stored interval length.','bit[i] stores the sum over (i-lowbit(i),i] in 1-based coordinates.','O(n log n) build here; O(log n) increment/prefix query','O(n) tree storage','Do not start an update at i=0, which would never advance. JS bitwise operates on signed 32-bit integers; use modest indexes.',
({a,ops},e=()=>{})=>{const bit=Array(a.length+1).fill(0),out=[];function add(i,d){for(i++;i<bit.length;i+=i&-i){bit[i]+=d;e('Update Fenwick block',{bit,index:i,delta:d},[i]);}}function prefix(end){let s=0;for(let i=end;i>0;i-=i&-i){s+=bit[i];e('Accumulate prefix block',{bit,index:i,sum:s},[i]);}return s;}a.forEach((x,i)=>add(i,x));for(const [op,x,y] of ops){if(op==='add')add(x,y);else out.push(prefix(y)-prefix(x));}return out;},
[[{a:[1,2,3,4],ops:[['sum',1,4],['add',2,5],['sum',0,4]]},[9,15]],[{a:[],ops:[['sum',0,0]]},[0]],[{a:[8],ops:[['sum',0,1]]},[8]],[{a:[1,1],ops:[['add',0,-1],['sum',0,2]]},[1]]],
`What does i & -i compute?|Lowest set bit|Highest set bit|i squared|Negative array index
Why use 1-based internal indexing?|Lowbit traversal advances for positive i|JS arrays start at one|i=0 gives largest lowbit|Avoid all loops
How get half-open range [l,r)?|prefix(r)-prefix(l)|prefix(r)+prefix(l)|bit[r]-bit[l] always|prefix(r-1)-prefix(l)
Which operation fits this implementation?|Point addition and range sum|Arbitrary range minimum updates|Graph cycle detection|String sorting`);
T('Heaps','Min heap: insertion and extract-min','min-heap','A binary min heap is a complete binary tree where each parent is <= its children. Insert at end and bubble up; extract root, move last to root and sift down.','The heap property holds everywhere except along the current repair path.','O(log n) per insertion/extraction; O(n log n) sequence here','O(n) heap and output','A heap is not globally sorted; extract repeatedly to obtain ordered values.',
(a,e=()=>{})=>{const h=[],out=[];for(const v of a){h.push(v);let i=h.length-1;while(i){const p=(i-1)>>1;if(h[p]<=h[i])break;[h[p],h[i]]=[h[i],h[p]];i=p;}e('Insert and bubble up',{tree:h,heap:h});}while(h.length){out.push(h[0]);const last=h.pop();if(h.length){h[0]=last;let i=0;while(true){let m=i,l=2*i+1,r=l+1;if(l<h.length&&h[l]<h[m])m=l;if(r<h.length&&h[r]<h[m])m=r;if(m===i)break;[h[i],h[m]]=[h[m],h[i]];i=m;}}e('Extract minimum',{tree:h,output:out});}return out;},
[[[8,1,5,3],[1,3,5,8]],[[],[]],[[7],[7]],[[3,3,-1],[-1,3,3]]],
`What is min-heap root?|Minimum key|Maximum always|Median|First inserted always
How repair insertion?|Bubble new leaf up|Delete root|Sort all nodes every time|Traverse DFS
How repair extract?|Move last to root and sift down|Leave root empty|Swap all leaves|Reverse array
Is heap array globally sorted?|No|Yes always|Only min heap|Only complete tree`);
T('Heaps','Max heap: priority ordering','max-heap','A max heap stores largest priority at root. This example inserts numeric priorities and repeatedly extracts maximum. A custom comparator can rank objects instead of numbers.','Every parent priority is >= child priorities after repair.','O(log n) per heap operation','O(n) heap plus output','Equal priorities have no guaranteed FIFO order without a separate sequence-number tie-breaker.',
(a,e=()=>{})=>{const h=[],out=[];for(const v of a){h.push(v);let i=h.length-1;while(i){let p=(i-1)>>1;if(h[p]>=h[i])break;[h[p],h[i]]=[h[i],h[p]];i=p;}e('Bubble high priority',{tree:h});}while(h.length){out.push(h[0]);const x=h.pop();if(h.length){h[0]=x;let i=0;while(true){let b=i,l=2*i+1,r=l+1;if(l<h.length&&h[l]>h[b])b=l;if(r<h.length&&h[r]>h[b])b=r;if(b===i)break;[h[i],h[b]]=[h[b],h[i]];i=b;}}e('Extract highest priority',{tree:h,output:out});}return out;},
[[[3,8,1,5],[8,5,3,1]],[[],[]],[[2],[2]],[[0,0,-1],[0,0,-1]]],
`Which key appears at root?|Maximum|Minimum always|Median|Last inserted
Which direction repairs a larger inserted key?|Up toward root|Down only|No repair|Reverse all values
How obtain descending values?|Repeated extract-max|Read raw heap array directly|Extract min once|Use FIFO queue
How guarantee FIFO equal priority?|Use insertion order as tie-breaker|Assume heap stability|Drop equal priorities|Sort by random number`);
T('Heaps','Priority queues and top K elements','priority-queue-top-k','Retain k largest values in a bounded min heap. The smallest retained value is the threshold. If a new value is larger, replace root; this avoids sorting all n elements.','After processing prefix, heap contains up to k largest values seen; root is smallest retained.','O(n log k + k log k) including sorted final result','O(k) heap and output','Return empty for k<=0; k>n returns all. Heap output itself is not sorted.',
({a,k},e=()=>{})=>{if(k<=0)return [];const h=[];function up(i){while(i){const p=(i-1)>>1;if(h[p]<=h[i])break;[h[p],h[i]]=[h[i],h[p]];i=p;}}function down(){let i=0;while(true){let m=i,l=2*i+1,r=l+1;if(l<h.length&&h[l]<h[m])m=l;if(r<h.length&&h[r]<h[m])m=r;if(m===i)break;[h[m],h[i]]=[h[i],h[m]];i=m;}}for(const x of a){if(h.length<k){h.push(x);up(h.length-1);}else if(x>h[0]){h[0]=x;down();}e('Maintain top-k heap',{array:a,tree:h,candidate:x});}return h.sort((x,y)=>y-x);},
[[{a:[5,1,9,3,7],k:3},[9,7,5]],[{a:[2],k:0},[]],[{a:[4,1],k:5},[4,1]],[{a:[2,2,1],k:2},[2,2]]],
`Why use a min heap for k largest?|Root is smallest retained threshold|Root is largest retained|Min heap is FIFO|Every item needs sorting first
When replace root?|New item exceeds root after heap reaches k|New item smaller always|Every duplicate|Never
What is heap capacity bound?|k|n²|Always n|1 always
What is benefit when k much smaller than n?|O(n log k) scan instead of full sort|Guaranteed O(1) scan|No memory needed|No comparisons needed`);
T('Graphs','Graph representation: adjacency list and matrix','graph-representation','A graph consists of vertices and edges. Directed edges have direction; undirected edges are recorded both ways. Weighted edges also carry cost. Build adjacency lists for integer vertices.','Each edge produces the appropriate directed adjacency entry, or two for undirected edges.','O(V+E) — initialize lists and process edges','O(V+E) — adjacency list','Adjacency matrix requires O(V²) space but constant-time edge lookup; parallel edges need explicit policy.',
({n,edges,directed},e=()=>{})=>{const adj=Array.from({length:n},()=>[]);for(const [u,v] of edges){adj[u].push(v);if(!directed)adj[v].push(u);e('Add adjacency edge',{nodes:n,edges,adjacency:adj,current:[u,v]});}return adj;},
[[{n:3,edges:[[0,1],[1,2]],directed:false},[[1],[0,2],[1]]],[{n:2,edges:[[0,1]],directed:true},[[1],[]]],[{n:1,edges:[],directed:true},[[]]],[{n:0,edges:[],directed:false},[]]],
`Which representation is efficient for sparse graphs?|Adjacency list|Dense V² matrix always|Sorted string of all labels|Stack only
How represent undirected edge?|Add both directions|Add only source|Discard destination|Make every vertex adjacent
What does E denote?|Number of edges|Number of vertices|Maximum depth always|Array length of values only
What is matrix space complexity?|O(V²)|O(1)|O(log V)|O(E) always`);
T('Graphs','Breadth-first search (BFS)','graph-bfs','BFS explores an unweighted graph level by level from a start vertex using a FIFO queue. Mark visited when enqueued to avoid duplicate work. Return reachability traversal order.','Queue contains discovered but unprocessed vertices; first discovery gives shortest edge count in unweighted graph.','O(V+E) using adjacency lists','O(V+E) representation plus O(V) queue and visited','BFS from one source does not necessarily visit disconnected vertices; scan all components if required.',
({adj,start},e=()=>{})=>{if(!adj.length)return [];const q=[start],seen=new Set(q),out=[],edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));for(let h=0;h<q.length;h++){const u=q[h];out.push(u);for(const v of adj[u])if(!seen.has(v)){seen.add(v);q.push(v);}e('Visit and enqueue neighbors',{nodes:adj.length,edges,queue:q.slice(h+1),visited:out,current:u});}return out;},
[[{adj:[[1,2],[3],[3],[]],start:0},[0,1,2,3]],[{adj:[[],[]],start:1},[1]],[{adj:[[1],[0]],start:0},[0,1]],[{adj:[],start:0},[]]],
`Which frontier structure does BFS use?|FIFO queue|LIFO stack|Min heap necessarily|Sorted list always
When mark visited?|At enqueue/discovery|Only after output all vertices|Never|Only when dequeued twice
What distance property holds in unweighted graph?|First discovery minimizes edge count|First discovery minimizes arbitrary weight|DFS always shorter|No distance property
What if graph disconnected?|A single-source BFS visits reachable component only|Always visits all vertices|Throws automatically|Creates missing edges`);
T('Graphs','Depth-first search (DFS)','graph-dfs','DFS explores one branch deeply before backtracking. A recursive stack naturally holds unfinished vertices. Mark visited on entry to prevent cycles from repeatedly recursing.','Visited vertices have already been discovered; recursive stack records active path.','O(V+E) — scan each reachable vertex and adjacency entry once','O(V) visited and call stack (plus representation)','Deep graphs may exceed JS recursion limits; iterative explicit stack is an alternative.',
({adj,start},e=()=>{})=>{if(!adj.length)return [];const seen=new Set(),out=[],edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));function dfs(u){seen.add(u);out.push(u);e('Enter vertex',{nodes:adj.length,edges,current:u,visited:out});for(const v of adj[u])if(!seen.has(v))dfs(v);e('Backtrack from '+u,{nodes:adj.length,edges,current:u,visited:out});}dfs(start);return out;},
[[{adj:[[1,2],[3],[3],[]],start:0},[0,1,3,2]],[{adj:[[1],[0]],start:0},[0,1]],[{adj:[[],[]],start:1},[1]],[{adj:[],start:0},[]]],
`What structure captures active DFS path?|Call stack or explicit stack|FIFO queue|Prefix array|Priority comparator
When mark visited?|When entering/discovering node|After all recursive calls only in cyclic graph|Never|Only for tree leaves
Why can recursive DFS fail on deep graph?|Finite call stack|Graph cannot have integers|Map cannot store nodes|BFS always impossible
Does DFS guarantee shortest unweighted paths?|No|Yes always|Only if directed|Only if weighted`);
T('Graphs','Connected components and flood fill','connected-components','For an undirected graph, start DFS/BFS at every unseen vertex. Each traversal finds one connected component; count all including isolated vertices. Flood fill on a grid is the same connectivity idea.','After a component traversal, all vertices reachable from its start are marked and belong together.','O(V+E) — scan vertices and edges once','O(V) visited/stack plus graph','For directed graphs weak and strong connectivity differ; this implementation assumes undirected adjacency.',
(adj,e=()=>{})=>{const seen=new Set(),edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));let count=0;for(let i=0;i<adj.length;i++){if(seen.has(i))continue;count++;const st=[i];seen.add(i);while(st.length){const u=st.pop();for(const v of adj[u])if(!seen.has(v)){seen.add(v);st.push(v);}e('Explore component '+count,{nodes:adj.length,edges,current:u,visited:[...seen],count});}}return count;},
[[[[1],[0],[],[4],[3]],3],[[],0],[[[]],1],[[[1],[0,2],[1]],1]],
`Why scan every vertex?|Find disconnected and isolated components|BFS starts at all already|Sort vertices|Count each edge twice
What forms a component?|Maximal mutually reachable undirected vertices|Random group of k vertices|Only high-degree nodes|Only one edge
How treat isolated vertex?|A component of size one|Ignore it|Always merge with first node|Count twice
What differs in directed graph?|Strong versus weak reachability|Vertices no longer exist|Edges are always undirected|Every graph is a tree`);
T('Graphs','Grid BFS: shortest path in a maze','grid-bfs','Map open cells to graph vertices with four-neighbor edges. BFS from start gives minimum number of moves through open cells; walls are 1, open cells 0. Return -1 when unreachable.','Distance assigned at first discovery is shortest in number of unweighted moves.','O(R×C) — each cell visited at most once','O(R×C) — distance matrix and queue','Validate blocked endpoints and boundaries; diagonal moves are excluded.',
({grid,start,end},e=()=>{})=>{const R=grid.length,C=grid[0]?.length??0;if(!R||grid[start[0]]?.[start[1]]!==0||grid[end[0]]?.[end[1]]!==0)return -1;const d=Array.from({length:R},()=>Array(C).fill(-1)),q=[start];d[start[0]][start[1]]=0;for(let h=0;h<q.length;h++){const [r,c]=q[h];e('Explore cell',{matrix:grid,distance:d,row:r,column:c});if(r===end[0]&&c===end[1])return d[r][c];for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const i=r+dr,j=c+dc;if(i>=0&&i<R&&j>=0&&j<C&&!grid[i][j]&&d[i][j]===-1){d[i][j]=d[r][c]+1;q.push([i,j]);}}}return -1;},
[[{grid:[[0,1,0],[0,0,0],[1,0,0]],start:[0,0],end:[2,2]},4],[{grid:[[0,1]],start:[0,0],end:[0,1]},-1],[{grid:[[0]],start:[0,0],end:[0,0]},0],[{grid:[[0,1,0]],start:[0,0],end:[0,2]},-1]],
`Which edges exist in this grid?|Four orthogonal open neighbors|All diagonal neighbors always|All cells directly connected|Wall cells only
What first discovered distance means?|Shortest move count|Largest possible path|Random weight|Depth-first path length
Which result means no route?| -1|0 always|1|The number of walls
Why mark distance at enqueue?|Prevent revisiting and preserve shortest levels|Allow duplicates|Sort coordinates|Make path weighted`);
T('Graphs','Undirected graph cycle detection','undirected-cycle','During DFS of a simple undirected graph, a visited neighbor other than the incoming parent indicates a cycle. Scan all components.','The parent edge is not counted as a cycle; any other visited neighbor closes a path.','O(V+E)','O(V) visited/stack','Parallel edges require tracking edge identity, not only parent vertex; this example assumes simple graph.',
(adj,e=()=>{})=>{const seen=new Set(),edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));function f(u,p){seen.add(u);for(const v of adj[u]){e('Inspect edge',{nodes:adj.length,edges,current:u,neighbor:v,parent:p});if(!seen.has(v)){if(f(v,u))return true;}else if(v!==p)return true;}return false;}for(let i=0;i<adj.length;i++)if(!seen.has(i)&&f(i,-1))return true;return false;},
[[[[1,2],[0,2],[0,1]],true],[[[1],[0,2],[1]],false],[[],false],[[[]],false]],
`Which visited neighbor indicates cycle?|A neighbor other than parent|Parent edge alone|Every first visit|An isolated vertex
Why exclude parent?|Undirected edge appears in both adjacency lists|Parent is always null|Parent values are sorted|Cycle cannot use edges
What graph assumption applies?|Simple undirected graph|Arbitrary parallel edge identities|DAG only|Weighted only
Why scan all vertices?|A different component may contain cycle|Root must have highest key|Each component is tree always|Only first vertex matters`);
T('Graphs','Directed cycle detection: DFS colors','directed-cycle','Use three states: unseen, active (gray), finished (black). An edge to an active vertex on current recursion stack is a back edge and establishes a directed cycle.','Active vertices are exactly the current DFS path; finished vertices have no unfinished outgoing exploration.','O(V+E)','O(V) state and stack','An edge to a finished vertex is not by itself a cycle.',
(adj,e=()=>{})=>{const color=Array(adj.length).fill(0),edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));function f(u){color[u]=1;e('Mark active',{nodes:adj.length,edges,current:u,color});for(const v of adj[u]){if(color[v]===1)return true;if(!color[v]&&f(v))return true;}color[u]=2;e('Mark finished',{nodes:adj.length,edges,current:u,color});return false;}for(let i=0;i<adj.length;i++)if(!color[i]&&f(i))return true;return false;},
[[[[1],[2],[0]],true],[[[1,2],[2],[]],false],[[],false],[[[0]],true]],
`What indicates directed cycle?|Edge to active gray vertex|Edge to finished vertex alone|First discovered vertex|An edge to unseen vertex
What does gray mean?|On active DFS stack|Finished permanently|Unseen|Deleted
What does black mean?|Exploration finished|Currently active|Never visited|Has no incoming edges necessarily
Why ordinary visited flag insufficient?|Cannot distinguish active path from finished subtree|Visited is always false|DFS cannot visit edges|Directed graphs have no cycles`);
T('Graphs','Topological sorting: Kahn algorithm','topological-sort','A topological ordering places source of every directed edge before destination. Kahn repeatedly removes vertices with indegree zero. If fewer than V are emitted, there is a cycle.','Indegree counts incoming edges from remaining vertices; queue contains vertices with no unmet prerequisites.','O(V+E)','O(V) indegree/queue plus output','Only DAGs have topological order. Multiple valid orders may exist.',
(adj,e=()=>{})=>{const d=Array(adj.length).fill(0),edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));for(const ns of adj)for(const v of ns)d[v]++;const q=[];d.forEach((x,i)=>{if(!x)q.push(i);});const out=[];for(let h=0;h<q.length;h++){const u=q[h];out.push(u);for(const v of adj[u])if(--d[v]===0)q.push(v);e('Remove zero-indegree node',{nodes:adj.length,edges,current:u,indegree:d,order:out});}return out.length===adj.length?out:null;},
[[[[1,2],[3],[3],[]],[0,1,2,3]],[[[1],[0]],null],[[],[]],[[[],[]],[0,1]]],
`Which nodes are initially eligible?|Indegree zero|Outdegree zero only|Largest key|Every node in cycle
What if emitted count < V?|A directed cycle exists|Graph must be connected|Ordering valid anyway|All edges weighted
What must every edge u→v satisfy in order?|u before v|v before u|u and v must be adjacent|u equals v
Can there be multiple orders?|Yes|No always|Only for cyclic graph|Only if no vertices`);
T('Graphs','Dijkstra shortest paths','dijkstra','For nonnegative edge weights, repeatedly settle the unsettled vertex with smallest tentative distance, then relax outgoing edges. This compact version uses an O(V²) linear minimum selection; heap implementation is faster on sparse graphs.','Settled distances are final because future paths through unsettled vertices cannot reduce them with nonnegative weights.','O(V²+E) linear-selection version; heap version O((V+E) log V)','O(V) distance/settled plus graph','Negative edges invalidate settling proof. Null represents unreachable values in output.',
({n,edges,start},e=()=>{})=>{const adj=Array.from({length:n},()=>[]);for(const [u,v,w] of edges)adj[u].push([v,w]);const d=Array(n).fill(Infinity),used=Array(n).fill(false);if(!n)return [];d[start]=0;for(let k=0;k<n;k++){let u=-1;for(let i=0;i<n;i++)if(!used[i]&&(u===-1||d[i]<d[u]))u=i;if(u===-1||d[u]===Infinity)break;used[u]=true;for(const [v,w] of adj[u])if(d[u]+w<d[v])d[v]=d[u]+w;e('Settle and relax',{nodes:n,edges,current:u,distance:d.map(x=>Number.isFinite(x)?x:null),settled:used});}return d.map(x=>Number.isFinite(x)?x:null);},
[[{n:4,edges:[[0,1,4],[0,2,1],[2,1,2],[1,3,1]],start:0},[0,3,1,4]],[{n:1,edges:[],start:0},[0]],[{n:3,edges:[[0,1,2]],start:0},[0,2,null]],[{n:2,edges:[[0,1,0]],start:0},[0,0]]],
`Which weights are required?|Nonnegative|All negative|Any negative cycle|Only weight exactly one
Which vertex is settled next?|Smallest unsettled tentative distance|Largest distance|Last inserted edge|Highest degree
What does relaxation test?|d[u]+w < d[v]|d[u]-w > d[v]|w alone equals zero|Always overwrite d[v]
Which data structure improves sparse version?|Min-priority queue|FIFO stack|Prefix sum|Trie`);
T('Graphs','Bellman-Ford and negative cycle detection','bellman-ford','Relax all directed edges up to V-1 rounds; shortest simple path uses at most V-1 edges. A further reachable improvement signals a negative cycle. Handles negative edges.','After k full passes, shortest paths using at most k edges have been considered; in-place relaxations may propagate farther.','O(VE) worst; early exit if no improvement','O(V) distances plus edges','Only detect negative cycles reachable from source; unreachable negative cycles do not invalidate that source.',
({n,edges,start},e=()=>{})=>{if(!n)return {distance:[],negativeCycle:false};const d=Array(n).fill(Infinity);d[start]=0;for(let i=0;i<n-1;i++){let changed=false;for(const [u,v,w] of edges)if(d[u]!==Infinity&&d[u]+w<d[v]){d[v]=d[u]+w;changed=true;}e('Relax round '+(i+1),{nodes:n,edges,distance:d.map(x=>Number.isFinite(x)?x:null)});if(!changed)break;}const negativeCycle=edges.some(([u,v,w])=>d[u]!==Infinity&&d[u]+w<d[v]);return {distance:negativeCycle?null:d.map(x=>Number.isFinite(x)?x:null),negativeCycle};},
[[{n:3,edges:[[0,1,4],[0,2,5],[1,2,-2]],start:0},{distance:[0,4,2],negativeCycle:false}],[{n:2,edges:[[0,1,1],[1,0,-2]],start:0},{distance:null,negativeCycle:true}],[{n:1,edges:[],start:0},{distance:[0],negativeCycle:false}],[{n:3,edges:[[1,2,-1],[2,1,-1]],start:0},{distance:[0,null,null],negativeCycle:false}]],
`How many normal relaxation rounds suffice without negative cycle?|V-1|E-1 always|V²|Exactly one
What does extra reachable improvement indicate?|Reachable negative cycle|Graph is necessarily a DAG|All edges positive|No route
Can negative edges be handled?|Yes, absent relevant negative cycles|No|Only weight -1|Only undirected
Why check d[u] finite?|Avoid propagating from unreachable vertices|Avoid zero weight|Ensure graph complete|Sort edges`);
T('Graphs','Floyd-Warshall all-pairs shortest paths','floyd-warshall','Dynamic programming expands allowed intermediate vertices. Initialize direct edge distances and diagonal zeros. For each k, improve d[i][j] via d[i][k]+d[k][j].','After k iteration shortest paths using intermediate vertices up to k have been considered.','O(V³)','O(V²) distance matrix','Negative edges allowed; negative diagonal after completion signals a negative cycle. This implementation assumes no negative cycles.',
({n,edges},e=()=>{})=>{const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));for(const [u,v,w] of edges)d[u][v]=Math.min(d[u][v],w);for(let k=0;k<n;k++){for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);e('Allow intermediate '+k,{matrix:d.map(r=>r.map(x=>Number.isFinite(x)?x:null)),intermediate:k});}return d.map(r=>r.map(x=>Number.isFinite(x)?x:null));},
[[{n:3,edges:[[0,1,2],[1,2,3],[0,2,9]]},[[0,2,5],[null,0,3],[null,null,0]]],[{n:1,edges:[]},[[0]]],[{n:0,edges:[]},[]],[{n:2,edges:[[0,1,-1]]},[[0,-1],[null,0]]]],
`What does k represent?|Allowed intermediate vertex|Current source only|Maximum edge cost|Number of components
What is transition?|min(d[i][j],d[i][k]+d[k][j])|max(d[i][j],w)|d[i][j]+k|d[k][k] only
What signals negative cycle?|Negative diagonal entry|Zero diagonal always|Positive edge|Missing edge
When choose Floyd-Warshall?|All-pairs distances on manageable vertex count|Single huge sparse graph by default|Only unweighted tree traversal|String matching`);
T('Graphs','Disjoint set union (Union-Find)','union-find','DSU represents disjoint sets with parent pointers. Find compresses paths; union attaches smaller root to larger size root. Return connectivity answers after union commands.','Each parent forest has one root per set; size is valid at roots, and union never changes membership except merging sets.','O((n+m) α(n)) amortized with size and path compression','O(n) parent and size plus output','Compare roots, not direct parents; path compression mutates the parent structure.',
({n,ops},e=()=>{})=>{const p=Array.from({length:n},(_,i)=>i),size=Array(n).fill(1),out=[];function find(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;}for(const [op,a,b] of ops){let x=find(a),y=find(b);if(op==='union'&&x!==y){if(size[x]<size[y])[x,y]=[y,x];p[y]=x;size[x]+=size[y];}else if(op==='same')out.push(x===y);e(op,{parent:p,size,output:out});}return out;},
[[{n:4,ops:[['union',0,1],['same',0,2],['union',1,2],['same',0,2]]},[false,true]],[{n:1,ops:[['same',0,0]]},[true]],[{n:3,ops:[['same',0,1]]},[false]],[{n:0,ops:[]},[]]],
`What identifies set membership?|Root representative|Direct parent only|Numeric key magnitude|Insertion timestamp
What does path compression do?|Shortens paths toward root|Sorts vertices|Deletes sets|Adds edge weights
Why union by size?|Attach smaller tree to larger root|Attach largest to smallest always|Prevent all merges|Create cycles
What is DSU useful for?|Connectivity and Kruskal MST|Substring search only|CSS layout|Array default sorting`);
T('Graphs','Kruskal minimum spanning tree','kruskal',
'Sort undirected weighted edges by cost. Add the cheapest edge if it joins two different DSU components. This gives a minimum spanning forest, and MST when connected.','Chosen edges are acyclic; each accepted edge is safe by the cut property.','O(E log E + E α(V)) — sorting dominates','O(V+E) copied sorted edges and DSU','Works with negative weights too; disconnected graph yields forest, not one spanning tree.',
({n,edges},e=()=>{})=>{const p=Array.from({length:n},(_,i)=>i);const find=x=>{while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;};let cost=0,chosen=0;const size=Array(n).fill(1);for(const [u,v,w] of [...edges].sort((a,b)=>a[2]-b[2])){let a=find(u),b=find(v);if(a!==b){if(size[a]<size[b])[a,b]=[b,a];p[b]=a;size[a]+=size[b];cost+=w;chosen++;}e('Consider edge',{nodes:n,edges,current:[u,v],cost,chosen,parent:p});}return {cost,chosen};},
[[{n:4,edges:[[0,1,1],[1,2,2],[0,2,5],[2,3,3]]},{cost:6,chosen:3}],[{n:1,edges:[]},{cost:0,chosen:0}],[{n:3,edges:[[0,1,4]]},{cost:4,chosen:1}],[{n:2,edges:[[0,1,-2]]},{cost:-2,chosen:1}]],
`Which edges are accepted?|Cheapest connecting different components|Every edge in sorted order|Largest edge first|Only edges to root
Which structure detects cycle efficiently?|DSU|Stack of strings|Trie|Prefix sum
How many edges for connected n-vertex MST?|n-1|n|n²|0 always
What result on disconnected input?|Minimum spanning forest|Always connected MST|Shortest paths from 0|Topological order`);
T('Graphs','Prim minimum spanning tree','prim',
'Grow a tree from a start vertex by selecting the lightest edge crossing from visited to unvisited. This version scans vertices for minimum key; restart for each component to produce forest.','Each key is cheapest edge connecting that unvisited vertex to the current tree.','O(V²+E) linear-selection implementation; heap variant O(E log V) on connected graph','O(V+E) adjacency/key state','MST minimizes total selected edge weight, unlike single-source shortest-path tree; disconnected output is a forest.',
({n,edges},e=()=>{})=>{const adj=Array.from({length:n},()=>[]);for(const [u,v,w] of edges){adj[u].push([v,w]);adj[v].push([u,w]);}const key=Array(n).fill(Infinity),used=Array(n).fill(false);let cost=0,chosen=0;for(let k=0;k<n;k++){let u=-1;for(let i=0;i<n;i++)if(!used[i]&&(u===-1||key[i]<key[u]))u=i;if(key[u]!==Infinity){cost+=key[u];chosen++;}used[u]=true;for(const [v,w] of adj[u])if(!used[v]&&w<key[v])key[v]=w;e('Add cheapest crossing vertex',{nodes:n,edges,current:u,keys:key.map(x=>Number.isFinite(x)?x:null),cost});}return {cost,chosen};},
[[{n:4,edges:[[0,1,1],[1,2,2],[0,2,5],[2,3,3]]},{cost:6,chosen:3}],[{n:1,edges:[]},{cost:0,chosen:0}],[{n:3,edges:[[0,1,4]]},{cost:4,chosen:1}],[{n:2,edges:[[0,1,-2]]},{cost:-2,chosen:1}]],
`Which edge is safe to add?|Lightest crossing current cut|Largest internal edge|Any edge creating cycle|Shortest complete path always
What does key[v] represent?|Cheapest connecting edge to current tree|Full source distance|Vertex degree|Number of neighbors
What differs from Dijkstra?|Prim minimizes tree edge sum, not path distances|Prim only accepts positive weights|Dijkstra requires undirected MST|Both always produce identical tree
What happens with disconnected graph?|Restart to form forest|Always throws|Create fake edges|Declare shortest paths`);
T('Graphs','Strongly connected components (Kosaraju)','scc',
'SCCs are maximal groups where every vertex can reach every other via directed paths. DFS finish order, transpose edges, then DFS in reverse finish order. Count SCCs.','In the transpose pass, the next unvisited vertex in decreasing finish time starts one complete SCC.','O(V+E) — two DFS passes and transpose','O(V+E) — transpose, state, recursion','Reversing discovery order is not sufficient; use finishing order.',
(adj,e=()=>{})=>{const n=adj.length,rev=Array.from({length:n},()=>[]),seen=Array(n).fill(false),order=[],edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));for(let u=0;u<n;u++)for(const v of adj[u])rev[v].push(u);function dfs(u,g,finish){seen[u]=true;for(const v of g[u])if(!seen[v])dfs(v,g,finish);if(finish)order.push(u);e(finish?'Finish vertex':'Assign SCC',{nodes:n,edges,current:u,order,visited:seen});}for(let i=0;i<n;i++)if(!seen[i])dfs(i,adj,true);seen.fill(false);let count=0;for(let i=order.length-1;i>=0;i--)if(!seen[order[i]]){count++;dfs(order[i],rev,false);}return count;},
[[[[1],[2],[0,3],[]],2],[[[1],[0]],1],[[],0],[[[],[]],2]],
`What characterizes an SCC?|Mutual directed reachability|Only weak reachability|Equal vertex degree|Identical edge weight
What is transpose?|Reverse every directed edge|Reverse node values|Remove all edges|Sort adjacency by value
Which order guides second pass?|Reverse DFS finishing order|Original insertion order|Increasing value order|Random BFS order
What is condensation of SCCs?|DAG of components|Always complete graph|One undirected cycle|A heap`);
T('Graphs','Bridges and low-link values','bridges',
'A bridge is an undirected edge whose removal increases component count. DFS discovery time tin and low (earliest ancestor reachable via subtree/back edge) identify bridges: low[child] > tin[parent].','low[u] is minimum discovery time reachable from subtree via tree edges and at most one back edge.','O(V+E)','O(V) arrays/stack plus graph and output','Simple undirected graph assumption; parallel edges require edge IDs. Articulation vertices use a related but different condition.',
(adj,e=()=>{})=>{const n=adj.length,tin=Array(n).fill(-1),low=Array(n).fill(0),out=[],edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));let time=0;function dfs(u,p){tin[u]=low[u]=time++;for(const v of adj[u]){if(v===p)continue;if(tin[v]>=0)low[u]=Math.min(low[u],tin[v]);else{dfs(v,u);low[u]=Math.min(low[u],low[v]);if(low[v]>tin[u])out.push([Math.min(u,v),Math.max(u,v)]);}e('Update low-link',{nodes:n,edges,current:u,tin,low,bridges:out});}}for(let i=0;i<n;i++)if(tin[i]<0)dfs(i,-1);return out.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);},
[[[[1],[0,2],[1,3],[2]],[[0,1],[1,2],[2,3]]],[[[1,2],[0,2],[0,1]],[]],[[],[]],[[[1],[0]],[[0,1]]]],
`What condition identifies tree edge u-v as bridge?|low[v] > tin[u]|low[v] < tin[u]|tin[v] === -1 after DFS|low[v] === low[u] always
What is discovery time?|Order vertex first visited|Edge cost|Degree|Shortest distance
Why a back edge may prevent bridge?|It gives alternate route to ancestor|It raises weight|It removes vertex|It changes graph to directed
How handle parallel edges correctly?|Track parent edge identity|Skip all edges to parent vertex blindly|Delete all duplicates always|Ignore low values`);
T('Greedy','Greedy choice and activity selection','activity-selection','Sort activities by finishing time and choose earliest finishing compatible activity. For maximizing number of nonoverlapping half-open intervals, exchange argument replaces first optimal activity with greedy choice without reducing feasibility.','Chosen intervals are compatible; earliest finishing remaining choice leaves maximal time for future choices.','O(n log n) typical sorting plus linear scan','O(n) sorted copy and result','Greedy choice depends on objective: earliest finish does not solve arbitrary weighted interval scheduling.',
(a,e=()=>{})=>{const b=a.map(x=>[...x]).sort((x,y)=>x[1]-y[1]||x[0]-y[0]),out=[];let end=-Infinity;for(const x of b){if(x[0]>=end){out.push(x);end=x[1];}e('Check earliest finishing activity',{intervals:b,selected:out,end:Number.isFinite(end)?end:null});}return out;},
[[[[1,3],[2,4],[3,5],[0,6],[5,7]],[[1,3],[3,5],[5,7]]],[[],[]],[[[2,3]],[[2,3]]],[[[0,2],[1,2],[2,4]],[[0,2],[2,4]]]],
`Which activity is preferred?|Earliest finish among compatible choices|Earliest start regardless of finish|Longest duration|Largest weight always
Why exchange argument?|Show greedy choice can replace an optimal first choice|Assume all greedy algorithms work|Avoid proof|Change problem
What convention permits start equal to previous end?|Half-open intervals|Every interval overlaps|Closed touching intervals always conflict|No time order
What variant needs different solution?|Weighted interval scheduling|Unweighted activity count|Empty input|One activity`);
T('Greedy','Fractional knapsack','fractional-knapsack','Items have positive weights and nonnegative values; fractions are allowed. Sort by value/weight ratio and fill remaining capacity greedily. Proof exchanges lower ratio weight for higher ratio weight.','Every allocated unit of capacity gets highest available remaining ratio.','O(n log n) comparison sorting plus scan','O(n) copied sorted array','Ratio greedy is not generally optimal for 0/1 knapsack where items cannot be divided.',
({items,capacity},e=()=>{})=>{const arr=[...items].sort((a,b)=>b[0]/b[1]-a[0]/a[1]);let value=0,remaining=capacity;for(const [v,w] of arr){if(remaining<=0)break;const take=Math.min(remaining,w);value+=v*take/w;remaining-=take;e('Take best ratio fraction',{item:[v,w],take,remaining,value});}return value;},
[[{items:[[60,10],[100,20],[120,30]],capacity:50},240],[{items:[],capacity:3},0],[{items:[[10,2]],capacity:1},5],[{items:[[10,2],[4,2]],capacity:4},14]],
`Which ratio determines order?|Value per weight|Weight per index|Total weight only|Lowest absolute value
Can items be divided?|Yes|No|Only integer halves always|Only if equal values
Why not apply directly to 0/1 variant?|Indivisible choices break exchange argument|0/1 has no capacity|0/1 sorts by name|Fractional never works
When stop?|Capacity exhausted or no items remain|After one item always|After lowest ratio|When item value equals zero always`);
T('Greedy','Jump game reachability','jump-game','Each nonnegative value is maximum jump distance forward. Track farthest reachable index; if next index lies beyond it, gap is impossible. Empty input is treated as reachable by convention.','Every position at or below farthest is reachable under jumps of any length up to max.','O(n) — one scan','O(1) — farthest index','Do not always jump exactly a[i]; a smaller jump can be necessary.',
(a,e=()=>{})=>{let far=0;for(let i=0;i<a.length;i++){if(i>far)return false;far=Math.max(far,i+a[i]);e('Extend reachable frontier',{array:a,index:i,far},[i]);if(far>=a.length-1)return true;}return true;},
[[[2,3,1,1,4],true],[[3,2,1,0,4],false],[[],true],[[0],true]],
`What does farthest represent?|Rightmost index reachable so far|Current chosen jump only|Smallest number|Number of jumps necessarily
When fail?|Current index > farthest|Any zero anywhere|Any positive value|Last index reached
Why can greedy frontier work?|All smaller forward jumps are allowed|Exact jumps only|Negative jumps always|Values are sorted
What does this problem optimize?|Reachability only|Minimum weighted shortest path|Maximum array sort order|Number of subsets`);
T('Dynamic Programming','Memoization: top-down Fibonacci','memoization','DP reuses results of overlapping subproblems. Memoized Fibonacci caches each n, so recursive branches reuse previously computed values. Define F(0)=0,F(1)=1.','Memo[n] equals Fibonacci(n) once computed; recursive dependencies have smaller arguments.','O(n) — compute each distinct state once','O(n) cache and recursion stack','Naive recursion repeats subproblems. Deep n can exceed call stack or Number precision.',
(n,e=()=>{})=>{const m=new Map([[0,0],[1,1]]);function f(k){if(m.has(k)){e('Reuse memo state',{n:k,value:m.get(k),memo:[...m]});return m.get(k);}const v=f(k-1)+f(k-2);m.set(k,v);e('Compute and save state',{n:k,value:v,memo:[...m]});return v;}return f(n);},
[[6,8],[0,0],[1,1],[10,55]],
`What does memoization store?|Results keyed by subproblem state|Every input permutation blindly|Only last output|Random candidates
What causes naive Fibonacci blowup?|Repeated overlapping subproblems|Only addition|Array indexing|Constant factors alone
Which states are base cases?|0 and 1|1 and 2 only in this definition|n and n+1|Negative infinity
Which direction is memoization?|Top-down|Bottom-up exclusively|Greedy|BFS only`);
T('Dynamic Programming','Tabulation and space optimization','tabulation',
'Bottom-up tabulation computes states in dependency order. Fibonacci uses previous two states, so retain only those instead of full table.','At iteration i, a=F(i-1), b=F(i) after update; recurrence uses two preceding values.','O(n)','O(1) Number-valued working state','Only discard old states when all future transitions no longer need them; safe integer limits still apply.',
(n,e=()=>{})=>{let a=0,b=1;for(let i=0;i<n;i++){[a,b]=[b,a+b];e('Advance recurrence',{index:i+1,current:a,next:b});}return a;},
[[7,13],[0,0],[1,1],[2,1]],
`What defines tabulation?|Compute smaller dependencies before larger states|Always recursive calls|Randomly solve states|No base cases
Why keep only two states here?|Recurrence depends only on prior two|Fibonacci is always zero|Array length always two|Cache cannot store numbers
What is a danger in general space optimization?|Discard a state needed later|Make code stable sort|Change arithmetic operator|Store too many comments
What is recursion stack in this version?|None beyond function frame|O(n) recursive calls|O(n²)|O(log n) recursion`);
T('Dynamic Programming','Climbing stairs recurrence','climbing-stairs','Count ways to climb n stairs with steps of one or two. Last step came from n-1 or n-2; sum distinct possibilities. dp[0]=1 means one empty way.','dp[i] counts all sequences ending at i; each has unique last step of size 1 or 2.','O(n)','O(n) table here; can reduce to O(1)','Zero steps has one way, not zero. Counting may overflow safe integer range.',
(n,e=()=>{})=>{const d=Array(n+1).fill(0);d[0]=1;for(let i=1;i<=n;i++){d[i]=d[i-1]+(i>=2?d[i-2]:0);e('Count paths to stair '+i,{dp:d,index:i},[i]);}return d[n];},
[[5,8],[0,1],[1,1],[2,2]],
`Why add dp[i-1] and dp[i-2]?|Disjoint choices for last step|Every path takes both simultaneously|They are always equal|Sort states
What is dp[0]?|1|0|-1|undefined
What states are needed at i?|Two previous states|All future states|Random state|Only current state
What does answer count?|Ordered step sequences|Unordered item weights|Minimum number of steps|Longest substring`);
T('Dynamic Programming','0/1 knapsack','knapsack-01',
'Choose each item at most once to maximize value under integer capacity. For each item update a 1D table in descending capacity order so an item cannot use its own newly updated value.',
'dp[c] after each item is maximum value using processed items within capacity c.','O(nW) — n items × capacity W (pseudo-polynomial)','O(W) — one table','Ascending capacity accidentally turns this into unbounded-style reuse. Weights must be positive integers.',
({items,W},e=()=>{})=>{const dp=Array(W+1).fill(0);for(const [w,v] of items){for(let c=W;c>=w;c--){dp[c]=Math.max(dp[c],dp[c-w]+v);e('Try item once',{item:[w,v],capacity:c,dp},[c]);}}return dp[W];},
[[{items:[[2,3],[3,4],[4,5]],W:5},7],[{items:[[2,3]],W:4},3],[{items:[],W:4},0],[{items:[[1,9]],W:0},0]],
`Why iterate capacity downward?|Do not reuse current item|Allow unlimited copies|Sort item values|Avoid considering each weight
What does dp[c] represent?|Best value within capacity c|Number of items always|Minimum weight only|The largest item value
Why pseudo-polynomial?|Runtime depends on numeric capacity W, not just its bit length|Runtime always polynomial in bits|No input constraints|Always exponential n!
Is ratio greedy enough?|No, indivisible items require other reasoning|Yes always|Only if values sorted|Only negative weights`);
T('Dynamic Programming','Unbounded knapsack','knapsack-unbounded',
'Each positive integer-weight item may be selected any number of times. Iterate capacities upward to permit repeated use of the current item.','dp[c] maximizes value among processed reusable item types within capacity c.','O(nW) pseudo-polynomial','O(W) table','Zero-weight positive-value item makes optimum unbounded; exclude zero weights.',
({items,W},e=()=>{})=>{const dp=Array(W+1).fill(0);for(const [w,v] of items)for(let c=w;c<=W;c++){dp[c]=Math.max(dp[c],dp[c-w]+v);e('Allow repeated item',{item:[w,v],capacity:c,dp},[c]);}return dp[W];},
[[{items:[[2,3],[3,4]],W:6},9],[{items:[[2,3]],W:4},6],[{items:[],W:5},0],[{items:[[1,2]],W:3},6]],
`Which capacity direction allows reuse?|Ascending|Descending|Random|Only capacity zero
What does unbounded refer to?|Unlimited copies per item type|Infinite capacity necessarily|Infinite input values|No output
Why exclude zero-weight positive-value item?|Optimum can be infinite|It always decreases result|It cannot be represented in JS|It forces descending order
What complexity depends on W?|Time and DP table size|Only stack depth|No complexity|Only number of graph vertices`);
T('Dynamic Programming','Coin change: minimum coins','coin-change-min',
'For positive integer denominations and amount, dp[s] is minimum coins to form exact s. Initialize dp[0]=0 and unreachable states Infinity; relax with smaller amounts.','All dependencies s-coin are smaller; finite dp[s] is best count among last-coin choices.','O(amount×coin types)','O(amount) table','Greedy largest coin fails for arbitrary denominations; return -1 if unreachable.',
({coins,amount},e=()=>{})=>{const d=Array(amount+1).fill(Infinity);d[0]=0;for(let s=1;s<=amount;s++){for(const c of coins)if(c<=s)d[s]=Math.min(d[s],1+d[s-c]);e('Find minimum for '+s,{dp:d.map(x=>Number.isFinite(x)?x:null),amount:s},[s]);}return Number.isFinite(d[amount])?d[amount]:-1;},
[[{coins:[1,3,4],amount:6},2],[{coins:[2],amount:3},-1],[{coins:[1],amount:0},0],[{coins:[2,5],amount:7},2]],
`What is dp[0]?|0 coins|1 coin|Infinity|-1
Which recurrence is used?|min(dp[s],1+dp[s-coin])|max(dp[s],coin)|dp[s-1]+s|dp[s]×coin
What sentinel indicates unreachable internally?|Infinity|0 always|1|Any negative denomination
Does largest-coin-first always work?|No|Yes|Only if amount odd|Only if coin counts equal`);
T('Dynamic Programming','Coin change: count combinations','coin-change-count',
'Count unordered combinations for an amount using unlimited distinct denomination types. Loop denominations outermost and amounts ascending; updating counts this way prevents counting different orders as distinct.','After processing each denomination, dp[s] counts combinations using only processed types.','O(amount×coin types)','O(amount)','Denominations must be positive and distinct; large counts may exceed safe integer range.',
({coins,amount},e=()=>{})=>{const dp=Array(amount+1).fill(0);dp[0]=1;for(const c of coins){for(let s=c;s<=amount;s++){dp[s]+=dp[s-c];e('Add combinations with coin '+c,{dp,amount:s},[s]);}}return dp[amount];},
[[{coins:[1,2,5],amount:5},4],[{coins:[2],amount:3},0],[{coins:[1,2],amount:0},1],[{coins:[2,3],amount:7},1]],
`Why outer loop over coins?|Count combinations, not permutations|Sort all outputs lexically|Prevent use of any coin twice|Avoid recurrence
What does dp[0]=1 mean?|One empty combination|One coin of zero value|No ways|Invalid amount
What if reverse loop nesting to amount outer?|May count ordered sequences instead|Always same result|Forces no duplicates|Makes amount negative
What does output count?|Exact amount combinations|Minimum coins|Maximum value|Number of denominations`);
T('Dynamic Programming','Longest increasing subsequence (LIS)','lis',
'Maintain tails[len-1] as smallest possible final value of a strictly increasing subsequence of length len. Binary search first tail >= current and replace/extend. Tails gives length, not necessarily a valid subsequence itself.','Tails is increasing, and tails[k] is minimum achievable tail for length k+1.','O(n log n) — lower bound per value','O(n) tails','Use lower bound for strict increase; upper bound for nondecreasing variant. Recover actual sequence with predecessor tracking.',
(a,e=()=>{})=>{const t=[];for(const x of a){let l=0,r=t.length;while(l<r){const m=(l+r)>>1;if(t[m]<x)l=m+1;else r=m;}t[l]=x;e('Replace smallest achievable tail',{array:a,tails:t,value:x,index:l},[l]);}return t.length;},
[[[10,9,2,5,3,7,101,18],4],[[],0],[[2,2,2],1],[[1,2,3],3]],
`What does tails[k] store?|Minimum achievable tail for subsequence length k+1|Original item k always|Longest substring|Sorted full input
Which boundary for strict increasing?|First tail >= x|First tail > x always|Last tail <= x|No search
Does tails always reconstruct actual LIS?|No, length only without predecessor tracking|Yes always|Only when negative|It is every subsequence
What is subsequence?|Preserves relative order, not necessarily contiguous|Always consecutive|Always sorted input copy|Any permutation`);
T('Dynamic Programming','Longest common subsequence (LCS)','lcs',
'Let dp[i][j] be longest common subsequence length for prefixes of two strings. If last symbols match use 1+diagonal; otherwise max of dropping either final symbol.','dp[i][j] is optimum over exactly the first i/j code points.','O(mn)','O(mn) table; rolling rows O(min(m,n)) for length','Subsequence need not be contiguous; longest common substring uses a different transition.',
({a,b},e=()=>{})=>{const x=Array.from(a),y=Array.from(b),d=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++){d[i][j]=x[i-1]===y[j-1]?1+d[i-1][j-1]:Math.max(d[i-1][j],d[i][j-1]);e('Compute prefix state',{matrix:d,row:i,column:j});}return d[x.length][y.length];},
[[{a:'abcde',b:'ace'},3],[{a:'',b:'abc'},0],[{a:'abc',b:'abc'},3],[{a:'abc',b:'def'},0]],
`What if final symbols match?|1 + diagonal state|Zero always|Max of full inputs|Subtract one
What if they differ?|Max of dropping either symbol|Add both adjacent states|Return immediately|Sort strings
What is dp[0][j]?|0|j|1|Infinity
How recover actual sequence?|Backtrack through table decisions|Read diagonal only always|Sort both strings|Take all distinct characters`);
T('Dynamic Programming','Edit distance (Levenshtein)','edit-distance',
'Minimum insertions, deletions and replacements (unit cost) transform one code-point sequence into another. dp[i][j] compares prefixes; match permits zero-cost diagonal.',
'Every optimal edit sequence ends by matching/replacing, inserting or deleting a symbol.','O(mn)','O(mn) table; rolling rows possible','Initialize empty prefix row/column to j/i; transposition not included in Levenshtein distance.',
({a,b},e=()=>{})=>{const x=Array.from(a),y=Array.from(b),d=Array.from({length:x.length+1},(_,i)=>Array.from({length:y.length+1},(_,j)=>i===0?j:j===0?i:0));for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++){d[i][j]=x[i-1]===y[j-1]?d[i-1][j-1]:1+Math.min(d[i-1][j],d[i][j-1],d[i-1][j-1]);e('Choose cheapest edit',{matrix:d,row:i,column:j});}return d[x.length][y.length];},
[[{a:'kitten',b:'sitting'},3],[{a:'',b:'abc'},3],[{a:'abc',b:'abc'},0],[{a:'a',b:'b'},1]],
`Which operations are unit-cost here?|Insert, delete, replace|Swap adjacent only|Sort entire string|Reverse array
What if characters match?|Use diagonal without cost|Add one always|Reset to zero regardless|Delete both
What is dp[0][j]?|j insertions|0|1|Infinity
Does ordinary Levenshtein include transposition as one edit?|No|Yes always|Only on odd length|Only for Unicode`);
T('Dynamic Programming','Grid path counting','grid-dp',
'Count right/down paths from top-left to bottom-right through open grid cells. dp[r][c] combines top and left states; obstacles force zero.','Each path into a cell has a unique last move, from above or left.','O(R×C)','O(R×C) table; one row possible','Initialize start only if open; blocked finish returns zero.',
(grid,e=()=>{})=>{const R=grid.length,C=grid[0]?.length??0;if(!R||!C)return 0;const d=Array.from({length:R},()=>Array(C).fill(0));for(let i=0;i<R;i++)for(let j=0;j<C;j++){if(!grid[i][j])d[i][j]=i===0&&j===0?1:(i?d[i-1][j]:0)+(j?d[i][j-1]:0);e('Count paths into cell',{matrix:d,row:i,column:j});}return d[R-1][C-1];},
[[[[0,0,0],[0,1,0],[0,0,0]],2],[[[0]],1],[[[1]],0],[[],0]],
`Which states determine current open cell?|Top and left|Bottom and right future states|All cells randomly|Only diagonal
What is obstacle state?|0|1 always|Infinity|A negative count
Why add both counts?|Last moves are disjoint|They always overlap|All paths same|Sort first
What if start blocked?|Zero paths|One empty valid route always|Throw always|Ignore obstacle`);
T('Dynamic Programming','House robber: take or skip','house-robber',
'Select maximum sum of nonadjacent nonnegative values. For each index decide skip (previous best) or take current plus best two positions back.','best for each prefix either excludes last item or includes it with previous item excluded.','O(n)','O(1) — two previous values','This contract permits selecting nothing; do not accidentally include adjacent values.',
(a,e=()=>{})=>{let prev2=0,prev=0;for(let i=0;i<a.length;i++){const current=Math.max(prev,prev2+a[i]);e('Choose take versus skip',{array:a,take:prev2+a[i],skip:prev,best:current},[i]);prev2=prev;prev=current;}return prev;},
[[[2,7,9,3,1],12],[[],0],[[5],5],[[2,1,1,2],4]],
`What does take add?|Current value plus best two positions back|Current plus previous value|Every prefix item|Only current index
What does skip retain?|Best previous prefix|Zero always|Current item always|Second largest
Why two states sufficient?|Recurrence depends on previous two prefix results|All items sorted|Graph complete|No dependencies
Which selection is forbidden?|Adjacent indexes|Nonadjacent indexes|Empty selection|Single item`);
T('Dynamic Programming','Subset sum and partition decision','subset-sum',
'Determine whether positive/nonnegative integer items can form target exactly, each used at most once. Boolean dp[s] tracks reachability; iterate sums descending. Equal partition reduces to target total/2 if sum is even.',
'After processing items, dp[s] true iff some subset of processed positions sums to s.','O(nT) pseudo-polynomial for target T','O(T) boolean table','Ascending loop permits reuse unintentionally; negative values need another state representation.',
({a,target},e=()=>{})=>{const d=Array(target+1).fill(false);d[0]=true;for(const x of a)for(let s=target;s>=x;s--){d[s]=d[s]||d[s-x];e('Try including '+x,{array:a,dp:d,sum:s},[s]);}return d[target];},
[[{a:[3,34,4,12,5,2],target:9},true],[{a:[2],target:4},false],[{a:[],target:0},true],[{a:[1,2],target:5},false]],
`What type of state is dp[s]?|Boolean reachability|Maximum profit|Minimum number of edges|Character frequency
Why descend s?|Avoid using current item twice|Allow unlimited items|Sort values|Remove all duplicates
What is dp[0]?|true|false|undefined|Infinity
What target for equal partition?|Half total if total even|Total sum|Largest number|Always zero`);
T('Dynamic Programming','Interval DP: matrix chain multiplication','matrix-chain',
'Given compatible matrix dimensions p0..pn, minimize scalar multiplication cost by choosing parenthesization. State dp[i][j] for matrices i..j tries last split k.',
'Both smaller intervals are optimal before combining cost p[i]×p[k+1]×p[j+1].','O(n³) — interval lengths, starts and splits','O(n²) table','Do not reorder matrices; only alter parentheses. One matrix needs zero multiplications.',
(p,e=()=>{})=>{const n=p.length-1;if(n<=0)return 0;const d=Array.from({length:n},()=>Array(n).fill(0));for(let len=2;len<=n;len++)for(let i=0;i+len<=n;i++){const j=i+len-1;let best=Infinity;for(let k=i;k<j;k++){best=Math.min(best,d[i][k]+d[k+1][j]+p[i]*p[k+1]*p[j+1]);e('Try last split',{matrix:d,left:i,right:j,split:k,best});}d[i][j]=best;}return d[0][n-1];},
[[[10,30,5,60],4500],[[7,8],0],[[2,3,4],24],[[1,2,3,4],18]],
`Which freedom exists?|Change parenthesization, not order|Reorder all matrices arbitrarily|Change dimensions|Drop matrices
What does dp[i][i] equal?|0|One multiplication|Infinity|Dimension p[i]
What is split cost term?|p[i]×p[k+1]×p[j+1]|p[i]+p[j]|n squared|p[k] only
Why fill shorter intervals first?|Longer transitions need solved subintervals|Sort dimensions|Avoid all loops|Matrices commute`);
T('String Algorithms','KMP pattern matching','kmp',
'Knuth-Morris-Pratt builds longest proper prefix that is also suffix (LPS) for pattern prefixes. On mismatch fall back using LPS rather than restarting matched text. Return first match using JS code-unit indexing.','j counts matched pattern prefix ending immediately before current text index; fallback preserves the longest possible compatible prefix.','O(n+m) — linear text scan and LPS construction','O(m) LPS table','Empty pattern matches index 0; proper prefix cannot equal full string. Code-unit indexing is deliberate.',
({text,pattern:p},e=()=>{})=>{if(!p.length)return 0;const lps=Array(p.length).fill(0);for(let i=1,j=0;i<p.length;){if(p[i]===p[j])lps[i++]=++j;else if(j)j=lps[j-1];else i++;e('Build prefix table',{pattern:p,lps,index:i,matched:j});}for(let i=0,j=0;i<text.length;){e('Match or fall back',{text,pattern:p,index:i,matched:j,lps});if(text[i]===p[j]){i++;j++;if(j===p.length)return i-j;}else if(j)j=lps[j-1];else i++;}return -1;},
[[{text:'ababcabcabababd',pattern:'ababd'},10],[{text:'abc',pattern:''},0],[{text:'aaaaa',pattern:'aa'},0],[{text:'abc',pattern:'d'},-1]],
`What does LPS store?|Longest proper prefix also suffix length|All pattern indexes sorted|Number of text occurrences|Hash code
On mismatch with j>0 what happens?|j = lps[j-1]|Restart i at zero always|Increment j|Delete text
Why linear scanning?|Fallback reduces matched state without rewinding text|Every pattern alignment compares fully|It sorts text|All letters unique
Which index convention is used?|UTF-16 code units|Grapheme clusters|UTF-8 bytes|Always Unicode code points`);
T('String Algorithms','Rabin-Karp rolling hash','rabin-karp',
'Compute polynomial rolling hashes of equal-length windows modulo a prime. Compare hash to pattern hash, then verify actual substring to reject collisions. This small-modulus example uses safe Number integer products.',
'Window hash represents the current m code units under the same polynomial as the pattern.','Expected O(n+m) for few hash hits; O(nm) worst due to verification','O(1) hash workspace excluding substring copies','Hash equality is not proof of string equality; always verify. Empty pattern returns 0.',
({text:t,pattern:p},e=()=>{})=>{const m=p.length;if(!m)return 0;if(m>t.length)return -1;const B=257,M=1000003;let power=1,ph=0,wh=0;for(let i=0;i<m;i++){ph=(ph*B+p.charCodeAt(i))%M;wh=(wh*B+t.charCodeAt(i))%M;if(i<m-1)power=power*B%M;}for(let i=0;i<=t.length-m;i++){e('Compare rolling hash',{text:t,pattern:p,index:i,windowHash:wh,patternHash:ph});if(wh===ph&&t.slice(i,i+m)===p)return i;if(i<t.length-m)wh=((wh-t.charCodeAt(i)*power%M+M)%M*B+t.charCodeAt(i+m))%M;}return -1;},
[[{text:'abacaba',pattern:'caba'},3],[{text:'abc',pattern:''},0],[{text:'xxa',pattern:'a'},2],[{text:'ab',pattern:'xyz'},-1]],
`What if hashes match?|Verify actual substring|Always accept immediately|Discard the match|Reverse string
What does rolling update do?|Remove outgoing contribution and add incoming|Recompute every substring always|Sort characters|Change modulus randomly
Why worst-case O(nm)?|Many hash hits trigger verification|Hash update is always O(m)|Text length equals zero|No collisions ever
Which contract is used for indexing?|UTF-16 code units|UTF-8 bytes|Human graphemes|Only ASCII`);
T('String Algorithms','Z algorithm','z-algorithm',
'Z[i] gives length of longest substring starting at i that equals a prefix. Reuse a rightmost match interval [l,r) to initialize subsequent matches. Useful for pattern search with a separator absent from inputs.',
'For i inside [l,r), previously computed Z values give a safe lower bound, then extend beyond known matching boundary.','O(n) — right boundary advances at most n times','O(n) Z table','Z[0] convention here is 0; choose a separator not present in either input when using for search.',
(s,e=()=>{})=>{const z=Array(s.length).fill(0);let l=0,r=0;for(let i=1;i<s.length;i++){if(i<r)z[i]=Math.min(r-i,z[i-l]);while(i+z[i]<s.length&&s[z[i]]===s[i+z[i]])z[i]++;if(i+z[i]>r){l=i;r=i+z[i];}e('Extend prefix match',{text:s,z,left:l,right:r,index:i},[i]);}return z;},
[['aaaa',[0,3,2,1]],['',[]],['abc',[0,0,0]],['ababa',[0,0,3,0,1]]],
`What does Z[i] measure?|Longest prefix matching at position i|Longest suffix ending at i|Index of minimum element|Frequency of all characters
What is benefit of reuse interval?|Skip known comparisons|Sort suffixes|Change input|Discard all match lengths
What convention for Z[0] here?|0|Length always| -1|undefined
What separator is safe for pattern search?|A symbol absent from text and pattern|Any repeated pattern symbol|Always letter a|A random existing character`);
T('Mathematics','Euclidean algorithm: GCD','gcd',
'Greatest common divisor is largest common positive divisor. Euclid replaces (a,b) by (b,a mod b) until b=0; gcd(a,0)=|a|.','gcd(a,b)=gcd(b,a mod b), with nonnegative remainder after taking absolute inputs.','O(log min(|a|,|b|)) divisions for positive inputs','O(1) — two numbers','Define gcd(0,0)=0 convention here; use BigInt for larger exact values.',
({a,b},e=()=>{})=>{a=Math.abs(a);b=Math.abs(b);while(b){const rem=a%b;e('Compute remainder',{a,b,remainder:rem});[a,b]=[b,rem];}return a;},
[[{a:48,b:18},6],[{a:0,b:7},7],[{a:-12,b:8},4],[{a:0,b:0},0]],
`What invariant does Euclid use?|gcd(a,b)=gcd(b,a%b)|gcd(a,b)=a+b|gcd(a,b)=a*b always|gcd(a,b)=b-a always
When stop?|b===0|a===b only|First iteration|Both values odd
What is gcd(a,0)?|abs(a)|0 always|1 always|undefined
What makes algorithm efficient?|Remainders reduce problem size|Enumerates every pair|Always sorts divisors|Uses exponential recursion`);
T('Mathematics','Least common multiple (LCM)','lcm',
'For nonzero integers lcm(a,b)=abs((a/gcd(a,b))*b), minimizing intermediate overflow compared with multiplying first. Zero input gives 0 by convention. Use BigInt for huge exact values.',
'The result is a common multiple and product relationship lcm×gcd=abs(a×b) holds for nonzero integers.','O(log min(|a|,|b|)) GCD work','O(1) numeric variables','Even dividing first may exceed Number.MAX_SAFE_INTEGER for huge inputs; do not claim unrestricted exactness.',
({a,b},e=()=>{})=>{if(!a||!b)return 0;let x=Math.abs(a),y=Math.abs(b);while(y){const r=x%y;e('Find gcd',{a:x,b:y,remainder:r});[x,y]=[y,r];}const lcm=Math.abs((a/x)*b);e('Compute LCM from gcd',{gcd:x,lcm});return lcm;},
[[{a:12,b:18},36],[{a:0,b:7},0],[{a:-4,b:6},12],[{a:3,b:5},15]],
`How derive LCM from GCD?|abs((a/gcd)*b)|a+b|gcd(a,b)^2|a%b
Why divide before multiply?|Reduce unnecessary intermediate magnitude|Guarantee BigInt return|Make every result zero|Avoid all precision limits
What is LCM when one value zero here?|0|Other value|1|Infinity
For coprime positive a,b LCM is?|a×b|a+b|1|a-b`);
T('Mathematics','Prime testing by trial division','prime-test','A prime integer >=2 has exactly two positive divisors. If composite n=a×b, one factor is <=sqrt(n). Test 2, then odd divisors through sqrt(n).','No tested divisor divides n; any composite must have a small factor in the tested range.','O(√n) divisions worst','O(1)','1 is not prime. Require safe integer input; handle n<2 and even values.',
(n,e=()=>{})=>{if(!Number.isSafeInteger(n)||n<2)return false;if(n===2)return true;if(n%2===0)return false;for(let d=3;d<=Math.floor(n/d);d+=2){e('Test divisor '+d,{n,divisor:d,remainder:n%d});if(n%d===0)return false;}return true;},
[[49,false],[2,true],[1,false],[97,true]],
`Why test through sqrt(n)?|Every composite has a factor no larger than sqrt(n)|All primes are smaller than sqrt(n)|Every divisor equals sqrt(n)|Only even values matter
Is 1 prime?|No|Yes|Only in JS|Only when odd
After testing 2, which divisors can be skipped?|Even divisors|Odd divisors|All primes|All factors
What is worst trial count order?|O(√n)|O(1)|O(log n) always|O(n²)`);
T('Mathematics','Sieve of Eratosthenes','sieve',
'To find all primes <=n, mark 0 and 1 composite, then for each unmarked p with p²<=n mark multiples from p². Smaller multiples already have a smaller prime factor.','Unmarked integers below current prime² have been correctly classified.','O(n log log n) typical sieve marking','O(n) boolean table and result','Include endpoint n; mark starting at p*p; use a typed array for memory-efficient large ranges.',
(n,e=()=>{})=>{const composite=Array(n+1).fill(false);composite[0]=true;if(n>=1)composite[1]=true;for(let p=2;p*p<=n;p++)if(!composite[p]){for(let k=p*p;k<=n;k+=p)composite[k]=true;e('Mark multiples of '+p,{prime:p,composite});}return Array.from({length:n+1},(_,i)=>i).filter(i=>!composite[i]);},
[[10,[2,3,5,7]],[0,[]],[2,[2]],[20,[2,3,5,7,11,13,17,19]]],
`Where start marking multiples of prime p?|p²|p itself|1|n+1
Why can smaller multiples be skipped?|Already marked by a smaller prime factor|They are all primes|They do not exist|They are negative
Which integers are not prime initially?|0 and 1|2 and 3|Every odd number|Every even number including 2
What is useful workload?|Many primality results up to bound|Single enormous integer with limited memory|Sorting strings|Shortest weighted path`);
T('Mathematics','Modular arithmetic and fast exponentiation','modular-exponentiation',
'Use repeated squaring to compute base^exponent mod m without constructing huge powers. When exponent odd multiply accumulator, square base, halve exponent. BigInt keeps products exact. Return decimal string.',
'acc × base^remaining ≡ original power modulo m; each bit iteration preserves equivalence.','O(log exponent) modular multiplications; cost depends on bit lengths','O(1) BigInt variables; their bit storage depends on modulus','Require m>0 and exponent>=0. Normalize negative base and avoid Number bitwise truncation.',
({base,exp,mod},e=()=>{})=>{let m=BigInt(mod),b=((BigInt(base)%m)+m)%m,k=BigInt(exp),acc=1n%m;while(k){if(k%2n)acc=acc*b%m;b=b*b%m;k/=2n;e('Process exponent bit',{acc:String(acc),base:String(b),remaining:String(k)});}return String(acc);},
[[{base:'2',exp:'10',mod:'1000'},'24'],[{base:'7',exp:'0',mod:'5'},'1'],[{base:'-2',exp:'3',mod:'5'},'2'],[{base:'3',exp:'3',mod:'1'},'0']],
`What happens after each iteration?|Square base and halve exponent|Increment exponent|Multiply by modulus|Sort bits
When multiply accumulator?|Current exponent is odd|Every exponent is even|Only last step always|Never
Why use BigInt here?|Exact modular products without Number precision loss|BigInt serializes to JSON automatically|BigInt is always constant cost|To force floating point
How many exponent iterations?|O(log exponent)|O(exponent²)|O(1) always|O(exponent)`);
T('Bit Manipulation','Bit operations: masks and XOR','bit-masks',
'Bitwise JS Number operations coerce to 32-bit integers. XOR cancels equal values: x^x=0 and x^0=x. If every number appears twice except one, XOR finds the single key. For wider integer bits use BigInt operators.',
'Accumulator is XOR of processed values; pairs cancel by associativity and commutativity.','O(n)','O(1)','Contract requires one unpaired signed 32-bit integer; XOR does not solve arbitrary frequency patterns.',
(a,e=()=>{})=>{let x=0;for(const v of a){x^=v;e('XOR next value',{array:a,value:v,accumulator:x,bits:(x>>>0).toString(2).padStart(32,'0')});}return x;},
[[[4,1,2,1,2],4],[[5],5],[[-3,2,2],-3],[[0,7,7],0]],
`What is x XOR x?|0|x|1|~x
What happens to Number bitwise operands in JS?|Coerced to 32-bit integers|Arbitrary precision automatically|Converted to UTF-8|Always floats unchanged
Which contract allows single XOR result?|Every other value occurs exactly twice|Arbitrary frequencies|All values distinct always|Only sorted strings
Which operator tests common set bits?|&|+|/|**`);
T('Bit Manipulation','Count set bits and power-of-two tests','set-bits',
'Brian Kernighan clears the lowest set bit using x &= x-1. Count iterations to count 1 bits. A positive integer is a power of two iff it has exactly one set bit. Use unsigned 32-bit contract.',
'Each iteration clears exactly one set bit and preserves higher remaining bits.','O(k) — k set bits, at most 32 for this representation','O(1)','Zero is not a power of two; JS bitwise signed results may require >>>0 to interpret unsigned.',
(n,e=()=>{})=>{let x=n>>>0,count=0;while(x){x=(x&(x-1))>>>0;count++;e('Clear lowest one bit',{remaining:x,bits:x.toString(2).padStart(32,'0'),count});}return count;},
[[13,3],[0,0],[1,1],[4294967295,32]],
`What does x & (x-1) do?|Clear lowest set bit|Set lowest zero bit|Clear highest bit|Toggle all bits
How many set bits in positive power of two?|1|0|2|32 always
Is zero power of two?|No|Yes|Only in binary|Only for unsigned
Why unsigned shift >>>0?|Interpret as unsigned 32-bit representation|Convert to BigInt|Preserve all bits beyond 32|Make negative floating point`);
T('Arrays','Merge two sorted arrays','merge-sorted-arrays',
'Compare current values of both sorted arrays and append smaller; left wins ties. Append remaining tails after one input exhausts. This is the merge-sort combine operation.','Output is sorted and contains exactly the consumed prefix values of both inputs.','O(n+m)','O(n+m) returned output, O(1) pointer workspace','Input must already be sorted under same comparator; do not drop equal values.',
({a,b},e=()=>{})=>{let i=0,j=0;const out=[];while(i<a.length||j<b.length){if(j===b.length||(i<a.length&&a[i]<=b[j]))out.push(a[i++]);else out.push(b[j++]);e('Append smallest remaining',{left:a,right:b,i,j,output:out});}return out;},
[[{a:[1,4,7],b:[2,3,8]},[1,2,3,4,7,8]],[{a:[],b:[2]},[2]],[{a:[1,1],b:[1]},[1,1,1]],[{a:[],b:[]},[]]],
`What precondition enables linear merge?|Both arrays sorted|Only one sorted|All values unique|Equal length
What to do when one input exhausted?|Append other remaining items|Stop and discard them|Restart both pointers|Sort output again
Why take left on equal?|Preserve stable order across left/right runs|Drop right duplicate|Skip entire left run|Change comparator
What is total output length?|n+m|n*m|min(n,m)|n-m`);
T('Hashing','Two sum using a hash map','two-sum-hash',
'For an unsorted array, scan and look for complement target-current among prior values. Return the first found pair of distinct positions; store current index only after lookup.','Map contains previously visited values and their latest index; any detected complement is a distinct earlier position.','O(n) expected with typical Map access','O(n) — value to index map','Do not insert before lookup or reuse same index; return [] if absent.',
({a,target},e=()=>{})=>{const m=new Map();for(let i=0;i<a.length;i++){const need=target-a[i];e('Look up complement',{array:a,index:i,need,seen:[...m]},[i]);if(m.has(need))return [m.get(need),i];m.set(a[i],i);}return [];},
[[{a:[2,7,11,15],target:9},[0,1]],[{a:[3,3],target:6},[0,1]],[{a:[1],target:2},[]],[{a:[],target:0},[]]],
`What complement is looked up?|target-current|current-target|target+current|current squared
Why check before insert?|Avoid using current index twice|Ensure sorted array|Make Map empty|Skip repeated values always
Does input need sorting?|No|Yes ascending|Yes descending|Only negative numbers
What does Map store?|Value to earlier index|Index to sorted rank always|All pair sums|Only target`);
T('Linked Lists','Merge sorted linked lists','merge-linked-lists',
'Merge two ascending lists by choosing smaller head, attaching it to a dummy tail, and advancing one pointer. Then attach rest. This works with existing nodes and constant extra pointer memory.','Merged list contains exactly consumed nodes in sorted order; unconsumed heads are minima of remaining lists.','O(n+m)','O(n+m) constructed nodes/output; O(1) merge pointer space','Save next before re-linking; inputs should be disjoint acyclic sorted lists if reusing nodes.',
({a,b},e=()=>{})=>{function build(x){let h=null;for(let i=x.length-1;i>=0;i--)h={v:x[i],next:h};return h;}let l=build(a),r=build(b);const dummy={next:null};let t=dummy;while(l&&r){if(l.v<=r.v){t.next=l;l=l.next;}else{t.next=r;r=r.next;}t=t.next;e('Attach smaller node',{left:l?.v??null,right:r?.v??null,attached:t.v});}t.next=l||r;const out=[];for(let p=dummy.next;p;p=p.next)out.push(p.v);return out;},
[[{a:[1,3,5],b:[2,4]},[1,2,3,4,5]],[{a:[],b:[1]},[1]],[{a:[],b:[]},[]],[{a:[2],b:[2]},[2,2]]],
`Why dummy head?|Uniform attachment including first node|Add extra value to result|Avoid following links|Sort all values
Which node attaches next?|Smaller head of remaining lists|Largest remaining tail|Random node|Both simultaneous
What if one list is empty?|Attach remaining other list|Discard other|Return dummy only|Throw
What makes merging stable across runs?|Left chosen on ties|Right chosen randomly|Equal nodes removed|Sort by pointer address`);
T('Stacks & Queues','Min stack: constant-time minimum','min-stack',
'Store each stack entry together with minimum at or below that entry. Push derives new min from old top; pop removes associated min. Supports repeated minima.', 'Top entry min equals minimum of all live values.', 'O(1) each command; O(m) for m commands','O(m) stack and output','Empty pop/min returns null by contract; do not use one scalar min without restoring history.',
(ops,e=()=>{})=>{const s=[],out=[];for(const [op,v] of ops){if(op==='push')s.push({v,min:Math.min(v,s.at(-1)?.min??Infinity)});else if(op==='pop')out.push(s.pop()?.v??null);else out.push(s.at(-1)?.min??null);e(op,{stack:s.map(x=>x.v),mins:s.map(x=>x.min),output:out});}return out;},
[[[['push',3],['push',1],['min'],['pop'],['min']],[1,1,3]],[[['min']],[null]],[[['push',2],['push',2],['pop'],['min']],[2,2]],[[],[]]],
`How restore previous minimum on pop?|Store min with each entry|Recompute all values always|Set min to Infinity every pop|Ignore old minimum
What is minimum operation time?|O(1)|O(n) here|O(n²)|O(log n) here
What about duplicate minima?|Each entry carries its own min|Drop duplicates always|Minimum becomes invalid|Never push same value
What is empty minimum here?|null|0 always|Infinity as returned answer|First input`);
T('Trees','Tree diameter','tree-diameter','Diameter is maximum number of edges on any simple path between two nodes, not necessarily passing through root. Bottom-up compute subtree heights (nodes) and maximize leftHeight+rightHeight.','At each node, candidate diameter through it joins deepest paths in left and right subtrees.','O(n)','O(h) stack','Track global best across all nodes; distinguish height in nodes from diameter in edges.',
(a,e=()=>{})=>{let best=0;function h(i){if(i>=a.length||a[i]===null)return 0;const l=h(2*i+1),r=h(2*i+2);best=Math.max(best,l+r);e('Evaluate path through node',{tree:a,index:i,left:l,right:r,diameter:best},[i]);return 1+Math.max(l,r);}h(0);return best;},
[[[1,2,3,4,5],3],[[],0],[[7],0],[[1,2,null,3,null,null,null,4],3]],
`Must diameter pass through root?|No|Yes always|Only if balanced|Only if root zero
What candidate length through node?|leftHeight + rightHeight|leftHeight × rightHeight|height only|Number of leaves
Why compute bottom-up?|Child heights needed before parent|Sort values|Find root only|Avoid subtrees
What unit used for diameter?|Edges|Nodes including both endpoints|Bytes|Levels only`);
T('Trees','AVL tree deletion and rebalancing','avl-delete',
'Remove key like ordinary BST deletion, then recompute heights and rebalance all affected ancestors. Choose rotation by child balance, not deleted key. Return updated inorder keys.',
'After each return, subtree satisfies BST ordering and AVL balance.','O(log n) deletion, O(n log n) build and O(n) output traversal','O(n) nodes/output plus O(log n) stack','Deletion can cause multiple ancestor rotations; compare child heights including zero balance case.',
({a,target},e=()=>{})=>{const H=x=>x?.h??0;const fix=x=>(x.h=1+Math.max(H(x.l),H(x.r)),x);function L(x){const y=x.r;x.r=y.l;y.l=fix(x);return fix(y);}function R(x){const y=x.l;x.l=y.r;y.r=fix(x);return fix(y);}function bal(p){if(!p)return p;fix(p);const b=H(p.l)-H(p.r);e('Rebalance ancestor',{node:p.v,balance:b});if(b>1){if(H(p.l.l)<H(p.l.r))p.l=L(p.l);return R(p);}if(b<-1){if(H(p.r.r)<H(p.r.l))p.r=R(p.r);return L(p);}return p;}function ins(p,v){if(!p)return {v,h:1,l:null,r:null};if(v<p.v)p.l=ins(p.l,v);else if(v>p.v)p.r=ins(p.r,v);return bal(p);}function del(p,v){if(!p)return null;if(v<p.v)p.l=del(p.l,v);else if(v>p.v)p.r=del(p.r,v);else{if(!p.l)return p.r;if(!p.r)return p.l;let s=p.r;while(s.l)s=s.l;p.v=s.v;p.r=del(p.r,s.v);}return bal(p);}let root=null;for(const v of a)root=ins(root,v);root=del(root,target);const out=[];function walk(p){if(p){walk(p.l);out.push(p.v);walk(p.r);}}walk(root);return out;},
[[{a:[9,5,10,0,6,11,-1,1,2],target:10},[-1,0,1,2,5,6,9,11]],[{a:[1],target:1},[]],[{a:[2,1,3],target:2},[1,3]],[{a:[2,1],target:8},[1,2]]],
`Why rebalance multiple ancestors?|Deletion can reduce subtree height repeatedly|Only root can ever become unbalanced|Every deletion adds height|AVL ignores balance
How choose rotation after deletion?|Compare child's subtree heights|Compare deleted value only|Choose randomly|Always rotate left
What does rotation preserve?|Inorder key order|Root identity always|Every old height|Array insertion order
What if deleted node has two children?|Replace with successor and delete successor|Drop both children|Make entire tree empty|Change colors only`);
T('Trees','Red-black deletion: left-leaning move-red repair','red-black-delete',
'Deletion in a left-leaning red-black BST moves red links toward the deletion path so it does not descend into a black 2-node, then fixes links while unwinding. For two children replace with successor. Root is recolored black.',
'Rotations and color flips preserve BST order; fix restores left-leaning links and black-height invariant after removal.','O(log n) deletion; O(n log n) build and O(n) inorder check','O(n) nodes/output and O(log n) recursion','This variant prechecks membership. Classic red-black double-black repair uses different cases; do not mix the variants.',
({a,target},e=()=>{})=>{const red=x=>!!x&&x.red;function L(x){const y=x.r;x.r=y.l;y.l=x;y.red=x.red;x.red=true;e('Rotate left',{node:y.v});return y;}function R(x){const y=x.l;x.l=y.r;y.r=x;y.red=x.red;x.red=true;e('Rotate right',{node:y.v});return y;}function flip(x){x.red=!x.red;x.l.red=!x.l.red;x.r.red=!x.r.red;e('Flip color links',{node:x.v});}function fix(x){if(red(x.r))x=L(x);if(red(x.l)&&red(x.l.l))x=R(x);if(red(x.l)&&red(x.r))flip(x);return x;}function ins(x,v){if(!x)return {v,red:true,l:null,r:null};if(v<x.v)x.l=ins(x.l,v);else if(v>x.v)x.r=ins(x.r,v);if(red(x.r)&&!red(x.l))x=L(x);if(red(x.l)&&red(x.l.l))x=R(x);if(red(x.l)&&red(x.r))flip(x);return x;}function moveL(x){flip(x);if(red(x.r?.l)){x.r=R(x.r);x=L(x);flip(x);}return x;}function moveR(x){flip(x);if(red(x.l?.l)){x=R(x);flip(x);}return x;}function min(x){while(x.l)x=x.l;return x;}function delMin(x){if(!x.l)return null;if(!red(x.l)&&!red(x.l.l))x=moveL(x);x.l=delMin(x.l);return fix(x);}function del(x,v){if(v<x.v){if(!red(x.l)&&!red(x.l?.l))x=moveL(x);x.l=del(x.l,v);}else{if(red(x.l))x=R(x);if(v===x.v&&!x.r)return null;if(!red(x.r)&&!red(x.r?.l))x=moveR(x);if(v===x.v){x.v=min(x.r).v;x.r=delMin(x.r);}else x.r=del(x.r,v);}return fix(x);}let root=null;for(const v of a){root=ins(root,v);root.red=false;}let p=root;while(p&&p.v!==target)p=target<p.v?p.l:p.r;if(p){if(!red(root.l)&&!red(root.r))root.red=true;root=del(root,target);if(root)root.red=false;}const out=[];function walk(x){if(x){walk(x.l);out.push(x.v);walk(x.r);}}walk(root);e('Inorder remaining keys',{array:out});return out;},
[[{a:[8,3,10,1,6,14,4,7,13],target:8},[1,3,4,6,7,10,13,14]],[{a:[1],target:1},[]],[{a:[1,2,3,4,5],target:1},[2,3,4,5]],[{a:[4,2,6],target:9},[2,4,6]]],
`Why move red links on descent?|Avoid deleting directly from a black 2-node|Remove all red nodes|Make root permanently red|Sort values
What restores local invariants during return?|Rotations and color flips|Only changing keys|Ignoring colors|Sorting parent pointers randomly
Final root color?|Black if nonempty|Always red|Equal to deleted node|No color
How handle two-child target?|Replace with inorder successor then delete minimum right|Drop entire right subtree|Swap random keys|Duplicate target`);
T('Graphs','Articulation points (cut vertices)','articulation-points',
'An articulation vertex disconnects some component if removed. DFS low-link test for nonroot u: some child v has low[v]>=tin[u]. Root is articulation iff it has more than one DFS child.',
'Without a back edge from child subtree to a strict ancestor of u, removing u separates that child.','O(V+E)','O(V) arrays and DFS stack','Root is special; bridge condition uses strict >, whereas nonroot articulation uses >=.',
(adj,e=()=>{})=>{const n=adj.length,tin=Array(n).fill(-1),low=Array(n).fill(0),cut=new Set(),edges=adj.flatMap((ns,u)=>ns.map(v=>[u,v]));let time=0;function f(u,p){tin[u]=low[u]=time++;let children=0;for(const v of adj[u]){if(v===p)continue;if(tin[v]>=0)low[u]=Math.min(low[u],tin[v]);else{children++;f(v,u);low[u]=Math.min(low[u],low[v]);if(p!==-1&&low[v]>=tin[u])cut.add(u);}e('Inspect cut condition',{nodes:n,edges,current:u,tin,low,cut:[...cut]});}if(p===-1&&children>1)cut.add(u);}for(let i=0;i<n;i++)if(tin[i]<0)f(i,-1);return [...cut].sort((a,b)=>a-b);},
[[[[1],[0,2,3],[1],[1]],[1]],[[[1,2],[0,2],[0,1]],[]],[[],[]],[[[1,2],[0],[0]],[0]]],
`Root articulation condition?|More than one DFS child|Any one child|Has parent|Degree always zero
Nonroot condition?|Some child low >= discovery of u|All child low < discovery|Low equals zero always|Vertex key largest
What is removed to test articulation?|Vertex and incident edges|One arbitrary edge|Only weight|A graph label
How differs from bridge condition?|Uses >= for nonroot instead of >|Exactly same for all roots|Uses only degree|Uses no DFS`);
T('Dynamic Programming','Longest common substring','longest-common-substring',
'Find length of longest contiguous substring shared by two strings. Matching final code points extend diagonal; mismatch resets state to zero. Track maximum over all endings.',
'dp[i][j] measures length of common suffix of prefixes ending at i-1,j-1.','O(mn)','O(mn) table; rolling row possible','Unlike LCS, do not take max of top/left upon mismatch.',
({a,b},e=()=>{})=>{const x=Array.from(a),y=Array.from(b),d=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));let best=0;for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++){d[i][j]=x[i-1]===y[j-1]?1+d[i-1][j-1]:0;best=Math.max(best,d[i][j]);e('Extend or reset suffix',{matrix:d,row:i,column:j,best});}return best;},
[[{a:'abcdxyz',b:'xyzabcd'},4],[{a:'abc',b:'ace'},1],[{a:'',b:'a'},0],[{a:'aaa',b:'aa'},2]],
`What happens on mismatch?|Reset current suffix length to zero|Take top/left maximum|Add one|Return entire string
What distinguishes substring?|Contiguous symbols|Any subsequence|Any permutation|Only sorted symbols
Why track global max?|Best substring may end before final prefixes|Only bottom-right always best|There are no matches|Reset always yields maximum
What is matching transition?|1+diagonal|top+left|dp[i][j]*2|0 always`);
T('Mathematics','Prime factorization','prime-factorization',
'Divide n repeatedly by each possible prime factor up to sqrt(remaining). When remaining>1 it is a final prime factor. Return factors with multiplicity in ascending order.',
'Product of emitted factors times remaining equals original n; no smaller factor still divides remaining.','O(√n) worst for trial divisors (integer arithmetic model)','O(log n) output factor count, O(1) variables','Use positive safe integers; 1 has no prime factors. Avoid multiplying d*d beyond safe limits by d<=n/d.',
(n,e=()=>{})=>{const out=[];for(let d=2;d<=Math.floor(n/d);d++){while(n%d===0){out.push(d);n/=d;e('Extract factor '+d,{remaining:n,factors:out});}}if(n>1){out.push(n);e('Final prime factor',{factors:out});}return out;},
[[84,[2,2,3,7]],[1,[]],[13,[13]],[36,[2,2,3,3]]],
`What does multiplicity mean?|Include every occurrence of a factor|Include only unique factors|Sort factors descending|Include 1 always
When is remaining > 1 at termination prime?|No candidate divisor <= sqrt(remaining) remains|Every remaining odd value prime|Always when remaining even|Never
What is factorization of 1?|Empty list|[1]|[0]|[2]
What invariant holds?|Emitted product × remaining = original|Sum equals original|Factors equal n always|Remaining increases`);
