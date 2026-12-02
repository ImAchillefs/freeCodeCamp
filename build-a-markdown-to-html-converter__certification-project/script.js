const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");


function h1(temp, code) {
  const h1Test = /^#\s[\s\S]*/gm;
  const h1Phrase = /#\s+(?:(?!#\s)[^\n])*/gm
  const h1Symbol = /#\s/gm;

  if (h1Test.test(code)) {
    let match = code.match(h1Phrase);
    let symbolMatch = code.match(h1Symbol);

    for (let i = 0; i < match.length; i++) {
      temp = code.replace(match[i], `<h1>${match[i]}</h1>`)
      code = temp.replace(symbolMatch[i], "");
    }
  } else {
    return code;
  }
  
  return code;
}

function h2(temp, code) {
  const h2Test = /^#{2}\s[\s\S]*/gm;
  const h2Phrase = /#{2}\s+(?:(?!#{2}\s)[^\n])*/gm;
  const h2Symbol = /#{2}\s/gm;

  if (h2Test.test(code)) {
    let match = code.match(h2Phrase);
    let matchSymbol = code.match(h2Symbol);
    for (let i = 0; i < match.length; i++) {
      temp = code.replace(match[i], `<h2>${match[i]}</h2>`)
      code = temp.replace(matchSymbol[i], "");
    }
    
  } else {
    return code;
  }

  return code;
}

function h3(temp, code) {
  const h3Test = /^#{3}\s[\s\S]*/gm;
  const h3Phrase = /#{3}\s+(?:(?!#{3}\s)[^\n])*/gm;
  const h3Symbol = /#{3}\s/gm;

  if (h3Test.test(code)) {
    let match = code.match(h3Phrase);
    let matchSymbol = code.match(h3Symbol);
    for (let i = 0; i < match.length; i++) {
      temp = code.replace(match[i], `<h3>${match[i]}</h3>`)
      code = temp.replace(matchSymbol[i], "");
    }
    
  } else {
    return code;
  }

  return code;
}

function b(temp, code) {
  const bTest = /\*{2}[^\n]*\*{2}|_{2}[^\n]*_{2}/gm;
  const bBefore = /(?:(?<=<strong>))\*{2}|(?:(?<=<strong>))_{2}/gm;
  const bAfter = /\*{2}(?:(?=<\/strong>))|_{2}(?:(?=<\/strong>))/gm;
  if (bTest.test(code)) {
    let match = [...code.match(bTest)];

    for (let i = 0; i < match.length; i++) {
      temp = code.replace(match[i], `<strong>${match[i]}</strong>`);
      temp = temp.replace(bBefore, "");
      code = temp.replace(bAfter, "");
    }
  
  } else {
    return code;
  }

  return code;
}

function em(temp, code) {
  const emTest = /(?<!\*)\*[^\n]*\*(?!\*)|(?<!_)_[^\n]*_(?!_)/gm;
  const emBefore = /(?:(?<=<em>))\*|(?:(?<=<em>))_/gm;
  const emAfter = /\*(?:(?=<\/em>))|_(?:(?=<\/em>))/gm;
  if (emTest.test(code)) {
    let match = [...code.match(emTest)];

    for (let i = 0; i < match.length; i++) {
      temp = code.replace(match[i], `<em>${match[i]}</em>`);
      temp = temp.replace(emBefore, "");
      code = temp.replace(emAfter, "");
    }

  } else {
    return code;
  }

  return code;
}

function img(temp, code) {
  const imgTest = /!\[([^\]]+)\]\(([^\)]+)\)/gm

  if (imgTest.test(code)){
    let match = [...code.match(imgTest)];

    for (let i = 0; i < match.length; i++) {
      console.log(match[i])
      temp = code.replace(imgTest, `<img alt="$1" src="$2">`);
      code = temp;

    }
  } else {
    return code;
  }

  return code;
}

function link(temp, code) {
  let linkTest = /\[([^\]]*)\]\(([^\)]*)\)/gm;

  if (linkTest.test(code)) {
    let match = [...code.match(linkTest)];

    for (let i = 0; i < match.length; i++) {
      temp = code.replace(linkTest, `<a href="$2">$1</a>`)
      code = temp;
    }
  } else {
    return code;
  }

  return code
}

function quote(temp, code) {
  let qTest = /^\>\s([^\n]*)/gm

  if (qTest.test(code)) {
    let match = [...code.match(qTest)];

    for (let i = 0; i < match.length; i++) {
      temp = code.replace(qTest, `<blockquote>$1</blockquote>`);
      code = temp;
    }
  } else {
    return code;
  }

  return code;
}

function convertMarkdown() {
  let input = markdownInput.value;
  let code = input;
  let temp = "";

  code = h1(temp, code);
  code = h2(temp, code);
  code = h3(temp, code);
  code = b(temp, code);
  code = em(temp, code);
  code = img(temp, code);
  code = link(temp,code);
  code = quote(temp, code);

  return code;
}



markdownInput.addEventListener("input", () => {
  htmlOutput.innerText = convertMarkdown();
  preview.innerHTML = convertMarkdown();
});
