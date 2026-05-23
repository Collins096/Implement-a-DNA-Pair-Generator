function pairElement(str) {
    // Object containing the DNA base pairs
    const pairs = {
      A: "T",
      T: "A",
      C: "G",
      G: "C"
    };
  
    // Convert each character into a pair
    return str.split("").map(base => [base, pairs[base]]);
  }
  
  // Example tests
  console.log(pairElement("ATCGA"));
  // [["A","T"],["T","A"],["C","G"],["G","C"],["A","T"]]
  
  console.log(pairElement("TTGAG"));
  // [["T","A"],["T","A"],["G","C"],["A","T"],["G","C"]]
  
  console.log(pairElement("CTCTA"));
  // [["C","G"],["T","A"],["C","G"],["T","A"],["A","T"]]