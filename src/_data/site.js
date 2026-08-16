// Converts a whole number to uppercase Roman numerals (subtractive notation).
function toRoman(number) {
  const numerals = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];

  let remainder = number;
  let result = "";
  for (const [value, symbol] of numerals) {
    while (remainder >= value) {
      result += symbol;
      remainder -= value;
    }
  }
  return result;
}

export default {
  title: "Templeman Creative",
  url: "https://templeman.io",
  language: "en",
  locale: "en_US",
  name: "Sam Templeman",
  description: "Sam Templeman is a full-stack web designer in Portland, Oregon",
  bio: "Full-stack web designer in Portland, Oregon.",
  email: "sam@templeman.io",
  twitterHandle: "@samueltempleman",
  copyright: toRoman(new Date().getFullYear()),

  menu: [
    { name: "About", url: "/" },
    { name: "Projects", url: "/projects/" },
    { name: "Notes", url: "/note/" },
  ],

  social: {
    github: "https://github.com/templeman",
    twitter: "https://twitter.com/samueltempleman",
    linkedin: "https://www.linkedin.com/in/samtempleman/",
  },
};
