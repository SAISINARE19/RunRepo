export interface EnvironmentVariable {
  name: string;
  value: string;
  required: boolean;
  sensitive: boolean;
}

export const sampleEnvironmentVariables: EnvironmentVariable[] = [
  {
    name: "DATABASE_URL",
    value: "postgresql://preview:sample-only@localhost:5432/demo",
    required: true,
    sensitive: true,
  },
  {
    name: "AUTH_SECRET",
    value: "sample-only-not-a-real-secret",
    required: true,
    sensitive: true,
  },
  {
    name: "OPENAI_API_KEY",
    value: "",
    required: true,
    sensitive: true,
  },
  {
    name: "AUTH_URL",
    value: "http://localhost:3000",
    required: false,
    sensitive: false,
  },
];
