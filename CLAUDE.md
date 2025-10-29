# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Pipedrive MCP (Model Context Protocol) server that provides full CRUD integration with Pipedrive CRM API. The MCP server allows AI assistants to read and write Pipedrive data including deals, contacts, organizations, activities, notes, pipelines, and stages. It supports both individual operations and batch operations for efficiency.

## Development Commands

### Initial Setup
```bash
npm install
```

### Development
```bash
npm run dev        # Run with auto-reload for development
npm run build      # Build TypeScript to JavaScript
npm run start      # Run the compiled server
```

### Testing & Quality
```bash
npm test           # Run tests
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking
```

## Architecture

### MCP Server Structure
- **src/index.ts** - Main MCP server entry point, handles tool registration and request routing
- **src/pipedrive-client.ts** - Pipedrive API client wrapper with authentication and request handling (includes generic POST, PUT, DELETE, and batch methods)
- **src/tools/** - Individual tool implementations for different Pipedrive resources
  - deals.ts - Deal read/write operations (includes batch operations)
  - persons.ts - Person/contact read/write operations (includes batch operations)
  - organizations.ts - Organization/company read/write operations (includes batch operations)
  - activities.ts - Activity read/write operations (includes batch operations)
  - notes.ts - Note read/write operations (includes batch operations)
  - pipelines.ts - Pipeline and stage read/write operations
  - search.ts - Search across entities
  - users.ts - User information operations
  - optimized.ts - Token-optimized read operations
  - quarterly.ts - Quarterly analysis operations
- **src/utils/** - Utility modules
  - validation.ts - Input validation helpers for write operations
  - token-optimizer.ts - Response optimization for token efficiency
  - date-context.ts - Date context enrichment for responses
- **src/types/** - TypeScript type definitions
  - write-operations.ts - Type definitions for all write operation payloads

### Key Design Patterns
1. **Tool-based Architecture**: Each Pipedrive resource type has its own tool module
2. **Full CRUD Support**: Create, Read, Update, Delete operations for all resources
3. **Batch Operations**: Efficient bulk operations using Promise.allSettled for parallel processing
4. **Error Handling**: Consistent error responses with Pipedrive API error details
5. **Authentication**: API key-based authentication passed via environment or config
6. **Pagination**: Handle Pipedrive's pagination for list operations
7. **Rate Limiting**: Respect Pipedrive API rate limits
8. **Validation**: Basic client-side validation with detailed server-side validation from Pipedrive API

### Write Operations Implementation

All write operations follow a consistent pattern:

**Create Operations:**
- Accept data payload as input
- Validate required fields
- Call `client.post()` with resource path and data
- Return full created resource from API

**Update Operations:**
- Accept id and data payload
- Extract id from args, pass remaining data as update payload
- Call `client.put()` with resource path and data
- Return updated resource from API

**Delete Operations:**
- Accept id as input
- Call `client.delete()` with resource path
- Return deletion confirmation from API

**Batch Operations:**
- Accept array of items (for create/update) or array of ids (for delete)
- Use `client.batchRequest()` which uses Promise.allSettled
- Returns results array with both successes and failures
- Partial success is supported - some items can fail without stopping others

## Pipedrive API Integration Notes

### Authentication
- Uses API token authentication (passed as `api_token` parameter)
- Token should be stored securely and never committed

### Common Operations Pattern
```typescript
// List resources with pagination
GET /api/v1/{resource}?api_token={token}&start={offset}&limit={limit}

// Get single resource
GET /api/v1/{resource}/{id}?api_token={token}

// Create resource
POST /api/v1/{resource}?api_token={token}

// Update resource  
PUT /api/v1/{resource}/{id}?api_token={token}

// Delete resource
DELETE /api/v1/{resource}/{id}?api_token={token}
```

### Important Pipedrive Concepts
- **Deals**: Sales opportunities with stages, values, and probabilities
- **Persons**: Individual contacts linked to deals and organizations
- **Organizations**: Companies that persons belong to
- **Activities**: Tasks, meetings, calls linked to deals/persons
- **Custom Fields**: Pipedrive allows custom fields on all major entities
- **Pipelines**: Deal workflows with multiple stages

## MCP Server Configuration

The server should be configured in Claude Desktop's config file:
```json
{
  "mcpServers": {
    "pipedrive": {
      "command": "node",
      "args": ["path/to/pipedrive-mcp/dist/index.js"],
      "env": {
        "PIPEDRIVE_API_TOKEN": "your_api_token_here"
      }
    }
  }
}
```

## Error Handling

- Always validate API token presence before making requests
- Return structured error responses with Pipedrive error details
- Handle rate limiting with appropriate retry logic
- Validate required fields based on Pipedrive's API requirements

## Type Safety

Use TypeScript interfaces for:
- Pipedrive API responses
- MCP tool inputs/outputs  
- Configuration objects
- Custom field definitions