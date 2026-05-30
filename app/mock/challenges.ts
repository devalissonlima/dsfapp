import { Challenge } from "../types/Challenge";

const challengesArr: Challenge[] = [
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: `  const a = 1;
  console.log(a)`,
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
  {
    id: "9012",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(3)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "lock",
  },
  {
    id: "3456",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(4)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "error",
  },
  {
    id: "1234",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(1)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "avaliable",
  },
  {
    id: "5678",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc fringilla, metus eget hendrerit laoreet, ipsum sapien sagittis enim, et placerat nisi sapien sit amet velit?",
    codeSnippet: "console.log(2)",
    explanation: "É apenas um console do javascript",
    createdAt: "30-05-2026",
    status: "success",
  },
];

export default challengesArr;
