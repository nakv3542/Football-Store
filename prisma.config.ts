import { defineConfig } from "@prisma/internals";

export default defineConfig({
  datamodelPath: "./schema.prisma",
  datasource: {
    provider: "postgresql",
    
  },
});
