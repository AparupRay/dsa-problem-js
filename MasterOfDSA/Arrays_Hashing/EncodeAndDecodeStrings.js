const encodeandDecodeStrings = {
  encode: function (strs) {
    //encode
    // Encodes a list of strings to a single string.
    let encodedString = "";

    for (let str of strs) {
      encodedString += str.length + "#" + str;
    }

    return encodedString;
  },

  decode: function (encodedString) {
    // Decodes a single string to a list of strings.
    const decodedStrings = [];
    let i = 0;

    while (i < encodedString.length) {
      const separatorIndex = encodedString.indexOf("#", i);
      const length = Number(encodedString.slice(i, separatorIndex));
      const start = separatorIndex + 1;
      const str = encodedString.slice(start, start + length);
      decodedStrings.push(str);
      i = start + length;
    }

    return decodedStrings;
  },
};

//Time Complexity: O(n) - where n is the total number of characters in all strings combined. We traverse the entire encoded string once during decoding and construct the encoded string in linear time during encoding.
//Space Complexity: O(n) - where n is the total number of characters in all strings combined. We store the encoded string and the decoded strings in separate data structures.

// Example usage:
const strings = ["Hello", "World", "This", "is", "a", "test"];
const encoded = encodeandDecodeStrings.encode(strings);
console.log("Encoded:", encoded);
const decoded = encodeandDecodeStrings.decode(encoded);
console.log("Decoded:", decoded);
//Dry run of the code:
// 1. Encoding:
//    - For "Hello": encodedString = "5#Hello"
//    - For "World": encodedString = "5#Hello5#World"
//    - For "This": encodedString = "5#Hello5#World4#This"
//    - For "is": encodedString = "5#Hello5#World4#This2#is"
//    - For "a": encodedString = "5#Hello5#World4#This2#is1#a"
//    - For "test": encodedString = "5#Hello5#World4#This2#is1#a4#test"
// 2. Decoding:
//    - Start at index 0, find the first "#", which is at index 1. The length is 5, so extract "Hello".
//    - Move to index 7, find the next "#", which is at index 8. The length is 5, so extract "World".
//    - Move to index 14, find the next "#", which is at index 15. The length is 4, so extract "This".
//    - Move to index 20, find the next "#", which is at index 21. The length is 2, so extract "is".
//    - Move to index 24, find the next "#", which is at index 25. The length is 1, so extract "a".
//    - Move to index 27, find the next "#", which is at index 28. The length is 4, so extract "test".
// Final decoded array: ["Hello", "World", "This", "is", "a", "test"]

// Key points and pattern to remember:
// 1. Use a delimiter (like #) to separate the length of each string from the string itself during encoding.
// 2. During decoding, read the length first, then extract the corresponding substring based on that length.
// 3. This approach ensures that we can handle strings of varying lengths and special characters without ambiguity.
// 4. The encoding and decoding processes are linear in time complexity, making them efficient for large lists of strings.
// 5. The space complexity is also linear, as we need to store the encoded string and the list of decoded strings.
// 6. This method is robust and can handle edge cases, such as empty strings or strings containing the delimiter character itself, by ensuring that the length prefix is always correctly interpreted.
