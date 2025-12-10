const extractHashtags = (post) => {
  const sentence = post.split(' ')
  let newArr = sentence.filter((word) => word[0] === "#")
  return newArr;
}

console.log(extractHashtags("Love this #coding bootcamp! #javascript #WebDev"));
// ["#coding", "#javascript", "#WebDev"]

console.log(extractHashtags("No hashtags here"));
// []

console.log(extractHashtags("#First word #last-word and #middle123 word"));
// ["#First", "#last-word", "#middle123"]
