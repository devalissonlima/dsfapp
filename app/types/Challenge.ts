export type Challenge = {
  id: string;
  title: string;
  codeSnippet: string;
  explanation: string;
  createdAt: string;
  status: "avaliable" | "lock" | "success" | "error";
};
