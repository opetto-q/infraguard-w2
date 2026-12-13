import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Quotes API",
      version: "1.0.0",
      description: "REST API for managing quotes and categories.",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server",
      },
    ],
    tags: [
      { name: "Health", description: "API health check" },
      { name: "Quotes", description: "Quote management" },
      { name: "Categories", description: "Category management" },
    ],
    components: {
      schemas: {
        Quote: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            quote: {
              type: "string",
              example: "The only way to do great work is to love what you do.",
            },
            author: { type: "string", example: "Steve Jobs" },
            categoryId: { type: "integer", example: 1 },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-12-11T10:00:00.000Z",
            },
          },
        },
        CreateQuote: {
          type: "object",
          required: ["quote", "author", "categoryId"],
          properties: {
            quote: { type: "string", example: "Keep moving forward." },
            author: { type: "string", example: "Walt Disney" },
            categoryId: { type: "integer", example: 1 },
          },
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Motivation" },
          },
        },
        CreateCategory: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Motivation" },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Resource not found",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
