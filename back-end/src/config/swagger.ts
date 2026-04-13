export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'RAG Agent Backend API',
    version: '1.0.0',
    description: 'REST API for chat and knowledge ingestion with Supabase pgvector + Gemini.',
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Local development',
    },
  ],
  tags: [
    { name: 'Chat', description: 'RAG chat endpoints' },
    { name: 'Knowledge', description: 'Knowledge upload and semantic search endpoints' },
  ],
  components: {
    schemas: {
      ChatRequestBody: {
        type: 'object',
        required: ['message'],
        properties: {
          message: {
            type: 'string',
            example: 'Chinh sach doi tra trong 7 ngay la gi?',
          },
        },
      },
      KnowledgeChunkMetadata: {
        type: 'object',
        required: ['filename', 'sourceType', 'uploadedAt', 'chunkIndex', 'totalChunks'],
        properties: {
          filename: { type: 'string', example: 'chinh-sach.pdf' },
          sourceType: { type: 'string', example: 'upload' },
          description: { type: 'string', example: 'Tai lieu noi bo Q2' },
          uploadedAt: { type: 'string', format: 'date-time' },
          chunkIndex: { type: 'number', example: 0 },
          totalChunks: { type: 'number', example: 8 },
        },
      },
      ChatResponseBody: {
        type: 'object',
        required: ['answer', 'sources'],
        properties: {
          answer: {
            type: 'string',
            example: 'Chinh sach doi tra ap dung trong 7 ngay voi san pham chua qua su dung.',
          },
          sources: {
            type: 'array',
            items: { $ref: '#/components/schemas/KnowledgeChunkMetadata' },
          },
        },
      },
      SearchKnowledgeRequestBody: {
        type: 'object',
        required: ['query'],
        properties: {
          query: { type: 'string', example: 'Phi giao hang tinh nhu the nao?' },
          limit: { type: 'number', example: 5, default: 5 },
        },
      },
      SearchKnowledgeResponseBody: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          count: { type: 'number', example: 3 },
          data: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                content: { type: 'string' },
                metadata: { $ref: '#/components/schemas/KnowledgeChunkMetadata' },
                similarity: { type: 'number', example: 0.92 },
              },
            },
          },
        },
      },
      UploadKnowledgeResponseBody: {
        type: 'object',
        required: ['success', 'message', 'processedFiles', 'totalChunks', 'files'],
        properties: {
          success: { type: 'boolean', example: true },
          message: { type: 'string', example: 'Knowledge files uploaded and vectorized successfully' },
          processedFiles: { type: 'number', example: 2 },
          totalChunks: { type: 'number', example: 15 },
          files: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                filename: { type: 'string', example: 'products.xlsx' },
                chunksStored: { type: 'number', example: 7 },
              },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        required: ['success', 'message'],
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'message is required' },
          details: {},
        },
      },
    },
  },
  paths: {
    '/api/chat': {
      post: {
        tags: ['Chat'],
        summary: 'Ask a question and receive a RAG answer',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ChatRequestBody' },
            },
          },
        },
        responses: {
          200: {
            description: 'Answer generated successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ChatResponseBody' },
              },
            },
          },
          400: {
            description: 'Invalid request',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          500: {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/api/knowledge/search': {
      post: {
        tags: ['Knowledge'],
        summary: 'Search semantic chunks in knowledge base',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SearchKnowledgeRequestBody' },
            },
          },
        },
        responses: {
          200: {
            description: 'Matched chunks',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/SearchKnowledgeResponseBody' },
              },
            },
          },
        },
      },
    },
    '/api/knowledge/upload': {
      post: {
        tags: ['Knowledge'],
        summary: 'Upload multiple files and store vectors into knowledge_base',
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                required: ['files'],
                properties: {
                  files: {
                    type: 'array',
                    items: {
                      type: 'string',
                      format: 'binary',
                    },
                  },
                  sourceType: {
                    type: 'string',
                    example: 'upload',
                  },
                  description: {
                    type: 'string',
                    example: 'Tai lieu training sales',
                  },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Files uploaded and vectorized',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UploadKnowledgeResponseBody' },
              },
            },
          },
          400: {
            description: 'Invalid file input',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
  },
};
