import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const personTools: Tool[] = [
  {
    name: 'get_persons',
    description: 'Get a list of persons from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        start: {
          type: 'number',
          description: 'Pagination start (default: 0)',
        },
        limit: {
          type: 'number',
          description: 'Number of items to return (default: 100, max: 500)',
        },
        user_id: {
          type: 'number',
          description: 'Filter by user ID',
        },
        filter_id: {
          type: 'number',
          description: 'Predefined filter ID',
        },
        first_char: {
          type: 'string',
          description: 'Filter by first letter of name',
        },
      },
    },
  },
  {
    name: 'get_person',
    description: 'Get a specific person by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Person ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_persons',
    description: 'Search for persons',
    inputSchema: {
      type: 'object',
      properties: {
        term: {
          type: 'string',
          description: 'Search term',
        },
        fields: {
          type: 'string',
          description: 'Comma-separated fields to search in',
        },
        exact_match: {
          type: 'boolean',
          description: 'Use exact match',
        },
        org_id: {
          type: 'number',
          description: 'Filter by organization ID',
        },
        start: {
          type: 'number',
          description: 'Pagination start',
        },
        limit: {
          type: 'number',
          description: 'Number of items to return',
        },
      },
      required: ['term'],
    },
  },
  {
    name: 'create_person',
    description: 'Create a new person in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Person name (required)',
        },
        owner_id: {
          type: 'number',
          description: 'User ID who will own the person',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID',
        },
        email: {
          type: 'string',
          description: 'Email address(es)',
        },
        phone: {
          type: 'string',
          description: 'Phone number(s)',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility: 1=Owner & followers, 3=Entire company',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'update_person',
    description: 'Update an existing person in Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Person ID to update (required)',
        },
        name: {
          type: 'string',
          description: 'Person name',
        },
        owner_id: {
          type: 'number',
          description: 'User ID who will own the person',
        },
        org_id: {
          type: 'number',
          description: 'Organization ID',
        },
        email: {
          type: 'string',
          description: 'Email address(es)',
        },
        phone: {
          type: 'string',
          description: 'Phone number(s)',
        },
        visible_to: {
          type: 'string',
          enum: ['1', '3', '5', '7'],
          description: 'Visibility setting',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'delete_person',
    description: 'Delete a person from Pipedrive',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'number',
          description: 'Person ID to delete (required)',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'batch_create_persons',
    description: 'Create multiple persons in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        persons: {
          type: 'array',
          description: 'Array of person objects to create',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'Person name (required)',
              },
              email: {
                type: 'string',
                description: 'Email address',
              },
              phone: {
                type: 'string',
                description: 'Phone number',
              },
              org_id: {
                type: 'number',
                description: 'Organization ID',
              },
            },
            required: ['name'],
          },
        },
      },
      required: ['persons'],
    },
  },
  {
    name: 'batch_update_persons',
    description: 'Update multiple persons in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        persons: {
          type: 'array',
          description: 'Array of person objects to update (each must include id)',
          items: {
            type: 'object',
            properties: {
              id: {
                type: 'number',
                description: 'Person ID (required)',
              },
              name: {
                type: 'string',
                description: 'Person name',
              },
            },
            required: ['id'],
          },
        },
      },
      required: ['persons'],
    },
  },
  {
    name: 'batch_delete_persons',
    description: 'Delete multiple persons in a single batch operation',
    inputSchema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          description: 'Array of person IDs to delete',
          items: {
            type: 'number',
          },
        },
      },
      required: ['ids'],
    },
  },
];